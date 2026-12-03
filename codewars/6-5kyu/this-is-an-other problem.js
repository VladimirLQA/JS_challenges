/*

*/

// eslint-disable-next-line no-unused-vars
function NamedOne(first, last) {
    this.firstName = first;
    this.lastName = last;

    Object.defineProperty(this, 'fullName', {
        get() {
            // eslint-disable-next-line no-undef
            return `${_firstName} ${_lastName}`;
        },
        set(value) {
            const parts = value.split(' ');
            if (parts.length === 2) {
                // eslint-disable-next-line no-undef
                _firstName = parts[0];
                // eslint-disable-next-line no-undef
                _lastName = parts[1];
            }
        },
    });
}
