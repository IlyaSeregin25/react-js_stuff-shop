/// <reference types="react" />

//Расположи этот файл либо в корне либо в src
//Не забудь подключить этот файл в tsconfig.app.json "include": ["src/**/*", "declarations.d.ts"],

//сначало '*.module.css' потом '*.css' иначе ТС ругается.
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}
declare module '*.css' {
  const content: {};
  export default content;
}

//Что бы ТС не ругался на svg картинки
//'*.svg' - вариант когда мы передаем пропсом url:string и <img src={LOGO} />.
//'*.svg?react' - вариант когда мы используем как компонент <LOGO width= ../>.
//Однако теперь по ctrl+click по пути файла картинка открываться не будет. Нужно расширение.
declare module '*.svg' {
  const content: string;
  export default content;
}
declare module '*.svg?react' {
  const ReactComponent: React.FC<React.SVGAttributes<SVGElement>>;
  export default ReactComponent;
}

declare module '*.png' {
  const content: string;
  export default content;
}
