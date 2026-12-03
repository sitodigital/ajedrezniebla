export async function onRequestGet({ env }) {
  if (!env.DB) {
    return Response.json(
      { error: "Falta configurar la base de datos D1 con el nombre DB." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const result = await env.DB.prepare(
      "INSERT INTO contador (id, visitas) VALUES ('global', 1) " +
      "ON CONFLICT(id) DO UPDATE SET visitas = visitas + 1 " +
      "RETURNING visitas"
    ).first();

    return Response.json(
      { visitas: Number(result.visitas) },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  } catch (error) {
    return Response.json(
      { error: "No se pudo actualizar el contador." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }
}
