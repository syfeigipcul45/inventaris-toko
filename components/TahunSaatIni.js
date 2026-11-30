"use client";

import { useEffect, useState } from "react";

export default function TahunSaatIni() {
  const [tahun, setTahun] = useState("");

  useEffect(() => {
    setTahun(String(new Date().getFullYear()));
  }, []);

  return tahun;
}
