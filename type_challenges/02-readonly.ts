interface Todo {
    title: string;
    description: string;
    comleted: boolean;
    meta: {
        author: string;
    };
}

type MyReadonly<TInput> = {
    readonly [Key in keyof TInput]: TInput[Key];
};

// eslint-disable-next-line no-unused-vars
type Result = MyReadonly<Todo>;

// TODO to go level deeper
{
    type MyReadonly<TInput> = {
        readonly [Key in keyof TInput]: TInput[Key] extends object ? MyReadonly<TInput[Key]> : TInput[Key];
    };

    // eslint-disable-next-line no-unused-vars
    type Result = MyReadonly<Todo>;
}
