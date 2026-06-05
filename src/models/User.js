export class User {
    constructor({ id, nombre, email }) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
    }

    static fromJson(data) {
        return new User({
            id: data.id,
            nombre: data.nombre,
            email: data.email,
        });
    }
}
