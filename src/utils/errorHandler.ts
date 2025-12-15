export function handleError(error: unknown, context: string): void {
  console.error(`\n❌ Error in ${context}:`);
  if (error instanceof Error) {
    console.error(`   ${error.message}`);
  } else {
    console.error(`   ${String(error)}`);
  }
  console.error('');
}