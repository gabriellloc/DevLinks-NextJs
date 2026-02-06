import { Button } from "@/components/Button";

export function Buttons() {
  return (
    <div className="p-6 flex flex-col gap-4">
      <Button children="Inscreva-se no NLW" />
      <Button children="Baixe meu e-book" />
      <Button children="Veja meu portfólio" />
      <Button children="Conheça meu curso" />
    </div>
  );
}
