interface DisplayProps {
  displayValue: string;
  expression: string;
  hasError: boolean;
}

export default function Display({
  displayValue,
  expression,
  hasError,
}: DisplayProps) {
  const resultSize =
    displayValue.length > 12
      ? 'result--extra-long'
      : displayValue.length > 8
        ? 'result--long'
        : '';

  return (
    <div className="display">
      <span className="operation">{expression}</span>

      <output className={hasError ? 'error' : `result ${resultSize}`}>
        {displayValue}
      </output>
    </div>
  );
}
