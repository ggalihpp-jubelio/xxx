import { useEffect, useMemo, useState } from "react";
import { fetchOrderCount, fetchUnits, submitOrder } from "../api/client";
import type { JerseyLine, Size } from "../types";

let nextId = 1;

function newJersey(): JerseyLine {
  return { id: nextId++, size: "", name: "", number: "" };
}

export function statusOf(j: { name: string; number: string }): "Nama & Nomor" | "Nama" | "Nomor" | "Polos" {
  const hasName = !!j.name.trim();
  const hasNumber = !!j.number.trim();
  if (hasName && hasNumber) return "Nama & Nomor";
  if (hasName) return "Nama";
  if (hasNumber) return "Nomor";
  return "Polos";
}

export function money(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}

export interface ConfirmationJersey {
  label: string;
  size: Size;
  status: string;
  name: string;
  number: string;
  price: number;
}

export interface Confirmation {
  unit: string;
  pic: string;
  date: string;
  jerseys: ConfirmationJersey[];
  total: number;
}

const UNIT_PRICE = 100000;

export function usePreorderForm() {
  const [units, setUnits] = useState<string[]>([]);
  const [unitsError, setUnitsError] = useState<string | null>(null);

  const [unitQuery, setUnitQuery] = useState("");
  const [unitOpen, setUnitOpen] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState("");

  const [existingCount, setExistingCount] = useState(0);
  const [existingLoading, setExistingLoading] = useState(false);

  const [picName, setPicName] = useState("");
  const [jerseys, setJerseys] = useState<JerseyLine[]>([newJersey()]);

  const [submitted, setSubmitted] = useState(false);
  const [triedSubmit, setTriedSubmit] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);

  useEffect(() => {
    fetchUnits()
      .then(setUnits)
      .catch((e: unknown) => setUnitsError(e instanceof Error ? e.message : "Gagal memuat daftar unit."));
  }, []);

  useEffect(() => {
    if (!selectedUnit) {
      setExistingCount(0);
      return;
    }
    let cancelled = false;
    setExistingLoading(true);
    fetchOrderCount(selectedUnit)
      .then((count) => {
        if (!cancelled) setExistingCount(count);
      })
      .catch(() => {
        if (!cancelled) setExistingCount(0);
      })
      .finally(() => {
        if (!cancelled) setExistingLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedUnit]);

  const filteredUnits = useMemo(() => {
    const q = unitQuery.trim().toUpperCase();
    const filtered = q ? units.filter((u) => u.includes(q)) : units;
    return filtered.slice(0, 60);
  }, [units, unitQuery]);

  function selectUnit(code: string) {
    setSelectedUnit(code);
    setUnitOpen(false);
    setUnitQuery("");
    setTriedSubmit(false);
  }
  function clearUnit() {
    setSelectedUnit("");
    setUnitQuery("");
    setUnitOpen(true);
  }

  function setSize(id: number, size: Size) {
    setJerseys((js) => js.map((j) => (j.id === id ? { ...j, size } : j)));
  }
  function setName(id: number, value: string) {
    setJerseys((js) => js.map((j) => (j.id === id ? { ...j, name: value } : j)));
  }
  function setNumber(id: number, value: string) {
    const clean = value.replace(/\D/g, "").slice(0, 2);
    setJerseys((js) => js.map((j) => (j.id === id ? { ...j, number: clean } : j)));
  }
  function addJersey() {
    setJerseys((js) => [...js, newJersey()]);
  }
  function removeJersey(id: number) {
    setJerseys((js) => (js.length > 1 ? js.filter((j) => j.id !== id) : js));
  }

  const canSubmit = jerseys.every((j) => !!j.size);
  const qty = jerseys.length;

  async function submit() {
    if (!canSubmit) {
      setTriedSubmit(true);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      await submitOrder({
        unit: selectedUnit,
        pic: picName,
        jerseys: jerseys.map((j) => ({ size: j.size, name: j.name, number: j.number })),
      });
      const conf: Confirmation = {
        unit: selectedUnit,
        pic: picName,
        date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
        jerseys: jerseys.map((j, i) => ({
          label: "#" + (i + 1),
          size: j.size as Size,
          status: statusOf(j),
          name: j.name.trim().toUpperCase(),
          number: j.number.trim(),
          price: UNIT_PRICE,
        })),
        total: jerseys.length * UNIT_PRICE,
      };
      setConfirmation(conf);
      setSubmitted(true);
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Gagal mengirim pesanan.");
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    nextId = 1;
    setUnitQuery("");
    setUnitOpen(false);
    setSelectedUnit("");
    setPicName("");
    setJerseys([newJersey()]);
    setSubmitted(false);
    setTriedSubmit(false);
    setSubmitError(null);
    setConfirmation(null);
  }

  return {
    unitsError,
    unitQuery,
    setUnitQuery,
    unitOpen,
    setUnitOpen,
    selectedUnit,
    selectUnit,
    clearUnit,
    filteredUnits,
    existingCount,
    existingLoading,
    picName,
    setPicName,
    jerseys,
    setSize,
    setName,
    setNumber,
    addJersey,
    removeJersey,
    qty,
    canSubmit,
    unitPrice: UNIT_PRICE,
    submitted,
    triedSubmit,
    submitting,
    submitError,
    submit,
    confirmation,
    resetForm,
  };
}
