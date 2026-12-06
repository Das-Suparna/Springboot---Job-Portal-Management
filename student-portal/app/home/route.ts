import { NextRequest, NextResponse } from 'next/server';
import { exec } from 'child_process';
import path from 'path';
import util from 'util';

// Promisify exec to use async/await
const execPromise = util.promisify(exec);

export async function POST(request: NextRequest) {
  try {
    const { text, numQuestions } = await request.json();

    // Validate input
    if (!text || typeof text !== 'string' || !numQuestions || typeof numQuestions !== 'number') {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
    }

    // Define the path to the Python script
    const scriptPath = path.join(process.cwd(), 'scripts', 'generate_mcqs.py');

    console.log('Executing command:', `python ${scriptPath} "${text}" ${numQuestions}`);

    // Call the Python script with the input text and number of questions
    const { stdout, stderr } = await execPromise(`python ${scriptPath} "${text}" ${numQuestions}`);

    if (stderr) {
      console.error('Python script stderr:', stderr);
      return NextResponse.json({ error: 'Error generating MCQs' }, { status: 500 });
    }

    let mcqs;
    try {
      mcqs = JSON.parse(stdout);
    } catch (parseError) {
      console.error('Error parsing JSON output:', parseError);
      return NextResponse.json({ error: 'Error parsing JSON output' }, { status: 500 });
    }

    return NextResponse.json(mcqs);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
