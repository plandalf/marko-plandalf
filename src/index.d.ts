export type Kind = "buy" | "inline" | "timer";
export type Input = Record<string, string>;
export type Shop = {
  host?: string;
  mode?: string;
  everywhere?: boolean;
  elements?: Partial<Record<Kind, Input>>;
};
export function check<T extends Shop>(file: string, config: T): T;
export function checkElement(file: string, kind: Kind, input: Input): Input;
export function settings(shop?: Shop): Required<Omit<Shop, "elements">>;
export function escape(value: unknown): string;
export function validate(
  kind: Kind,
  input: Input,
): { data: Input | null; errors: Input };
export const controls: Record<
  Kind,
  {
    key: string;
    title: string;
    initial: string;
    choices?: Input;
    help?: string;
  }[]
>;
export const names: Record<Kind, string>;
export const descriptions: Record<Kind, string>;
export const modes: Input;
export const note: string;
export function policy(shop?: Shop): Record<string, string[]>;
