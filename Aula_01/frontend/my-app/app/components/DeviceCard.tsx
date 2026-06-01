"use client";

interface DeviceProps {
  temperatura: number;
  pressao: number;
  umidade: number;
  sensor_presenca: boolean;
  trava_seguranca: boolean;
}

export default function DeviceCard(props: DeviceProps) {
  return (
    <div style={{
      background: "#f3f3f3",
      borderRadius: "8px",
      padding: "16px",
      marginBottom: "12px",
      width: "100%",
      maxWidth: "400px"
    }}>
      <h2>📟 Dados do Sensor</h2>

      <p><strong>Temperatura:</strong> {props.temperatura}°C</p>
      <p><strong>Pressão:</strong> {props.pressao} Pa</p>
      <p><strong>Umidade:</strong> {props.umidade}%</p>
      <p><strong>Sensor de Presença:</strong> {props.sensor_presenca ? "Ativado" : "Desativado"}</p>
      <p><strong>Trava de Segurança:</strong> {props.trava_seguranca ? "Ativada" : "Desativada"}</p>
    </div>
  );
}