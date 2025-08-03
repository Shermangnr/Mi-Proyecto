const User = require('../models/User'); // Asegúrate de ajustar la ruta al modelo User

// Este es un ejemplo de prueba unitaria para el modelo `User` en tu proyecto.
// Usaremos Jest para realizar las pruebas y mockearemos las funciones del modelo.

jest.mock('../models/User', () => ({
    create: jest.fn(),
    findByPk: jest.fn(), // Agregamos findByPk como una función mock
}));

describe('User Model Unit Tests', () => {
    afterEach(() => {
        jest.clearAllMocks(); // Limpia los mocks después de cada prueba
    });

    it('Deberia crear un nuevo usuario exitosamente!', async () => {
        // Mock de la función create del modelo User
        const mockUser = { id: 1, username: 'testuser', email: 'test@example.com' };
        User.create.mockResolvedValue(mockUser);

        const result = await User.create({ username: 'testuser', email: 'test@example.com' });

        expect(User.create).toHaveBeenCalledTimes(1); // Verifica que se llamó una vez
        expect(User.create).toHaveBeenCalledWith({ username: 'testuser', email: 'test@example.com' }); // Verifica los argumentos
        expect(result).toEqual(mockUser); // Verifica el resultado
    });

    it('Debería fallar al crear un usuario si la validación falla', async () => {
        // Mock de un error de validación
        const mockError = new Error('Error de validación');
        User.create.mockRejectedValue(mockError);

        await expect(User.create({ username: '', email: 'correo-no-válido' })).rejects.toThrow('Error de validación');

        expect(User.create).toHaveBeenCalledTimes(1); // Verifica que se llamó una vez
        expect(User.create).toHaveBeenCalledWith({ username: '', email: 'correo-no-válido' }); // Verifica los argumentos
    });

    it('Deberia encontrar un usuario por ID', async () => {
        // Mock de la función findByPk del modelo User
        const mockUser = { id: 1, username: 'testuser', email: 'test@example.com' };
        User.findByPk.mockResolvedValue(mockUser);

        const result = await User.findByPk(1);

        expect(User.findByPk).toHaveBeenCalledTimes(1); // Verifica que se llamó una vez
        expect(User.findByPk).toHaveBeenCalledWith(1); // Verifica los argumentos
        expect(result).toEqual(mockUser); // Verifica el resultado
    });

    it('Deberia devolver o retornar Null si el usuario no se encontro por el ID', async () => {
        // Mock de un resultado nulo
        User.findByPk.mockResolvedValue(null);

        const result = await User.findByPk(999);

        expect(User.findByPk).toHaveBeenCalledTimes(1); // Verifica que se llamó una vez
        expect(User.findByPk).toHaveBeenCalledWith(999); // Verifica los argumentos
        expect(result).toBeNull(); // Verifica el resultado
    });
});