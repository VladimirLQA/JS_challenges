import { stringify } from './utils.js';

class Logger {
    private ANSI_COLORS = {
        GREEN: '\u001b[32m%s\u001b[0m',
        RED: '\u001b[31m%s\u001b[0m',
        YELLOW: '\u001b[33m%s\u001b[0m',
        CYAN: '\u001b[36m%s\u001b[0m',
    };

    private log(value: unknown, color: keyof typeof this.ANSI_COLORS) {
        const dataToLog = stringify(value);
        console.log(this.ANSI_COLORS[color], dataToLog);
    }

    public info(value: unknown) {
        this.log(value, 'GREEN');
    }

    public error(value: unknown) {
        this.log(value, 'RED');
    }

    public warning(value: unknown) {
        this.log(value, 'YELLOW');
    }
}

export const logger = new Logger();
