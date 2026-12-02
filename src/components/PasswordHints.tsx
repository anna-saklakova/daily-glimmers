import { validatePassword } from "@/lib/password-validation";

interface PasswordHintsProps {
  password: string;
  submitAttempted?: boolean;
}

const PasswordHints = ({ password, submitAttempted = false }: PasswordHintsProps) => {
  if (password.length === 0) return null;

  const v = validatePassword(password);
  const isValid = !v.tooShort && !v.missingLatin && !v.missingDigit && v.invalidChars.length === 0;

  const boldLatin = submitAttempted && v.missingLatin;
  const boldDigit = submitAttempted && v.missingDigit;

  return (
    <div className="mt-1.5 space-y-0.5">
      {!isValid && (
        <>
          {v.tooShort && (
            <p className="text-xs text-amber-600 dark:text-amber-400">Password is too short.</p>
          )}
          {!v.tooShort && (v.missingLatin || v.missingDigit) && (
            <p className="text-xs text-amber-600 dark:text-amber-400">Password is too weak.</p>
          )}
          {v.invalidChars.length > 0 && (
            <p className="text-xs text-amber-600 dark:text-amber-400">
              Unsupported character{v.invalidChars.length > 1 ? "s" : ""}: {v.invalidChars.map(c => `"${c}"`).join(", ")}
            </p>
          )}
        </>
      )}
      <p className="text-xs text-muted-foreground">
        Use at least 8 characters. Mix{" "}
        <span className={boldDigit ? "font-bold" : ""}>numbers (0-9)</span>
        {" "}and{" "}
        <span className={boldLatin ? "font-bold" : ""}>latin characters (A-Z, a-z)</span>.
      </p>
    </div>
  );
};

export default PasswordHints;
