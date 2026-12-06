import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export const POST = async (req) => {
  const formData = await req.formData();
  const file = formData.get("resume");

  if (!file || file.type !== "application/pdf") {
    return NextResponse.json({ error: "Please upload a PDF" }, { status: 400 });
  }

  // Create upload folder if not exists
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

  const fileName = `${Date.now()}_${file.name}`;
  const filePath = path.join(uploadDir, fileName);

  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(filePath, buffer);

  // Return public URL
  const fileUrl = `/uploads/${fileName}`;
  return NextResponse.json({ fileUrl });
};
