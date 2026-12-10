"use client";
/* Calcula si la oficina está ABIERTA o CERRADA ahora mismo (hora de Bolivia) */
import { useEffect, useState } from "react";
import { HORARIOS } from "../datos/empresa";

export function useHorarioAbierto() {
  const [estado, setEstado] = useState<{ abierto: boolean; dia: number } | null>(null);

  useEffect(() => {
    const calcular = () => {
      const partes = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/La_Paz",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      }).formatToParts(new Date());
      const obtener = (t: string) => partes.find((p) => p.type === t)?.value ?? "";
      const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(obtener("weekday"));
      const minutos = (parseInt(obtener("hour"), 10) % 24) * 60 + parseInt(obtener("minute"), 10);
      const horario = HORARIOS.find((h) => h.dias.includes(dia));
      setEstado({
        dia,
        abierto: !!horario && horario.hasta > 0 && minutos >= horario.desde && minutos < horario.hasta,
      });
    };
    calcular();
    const id = setInterval(calcular, 60000);
    return () => clearInterval(id);
  }, []);

  return estado;
}
