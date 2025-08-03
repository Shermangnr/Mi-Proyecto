import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-csv-home',
  templateUrl: './csv-home.component.html',
  styleUrls: ['./csv-home.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class CsvHomeComponent implements OnInit {
  users: any[] = [];
  showUsers: boolean = true;

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.loadUsers();
  }

  // loadUsers() {
  //   this.authService.getAllUsers().subscribe({
  //     next: res  => this.users = res.users,
  //     error: err => console.error('Error al cargar usuarios', err)
  //   });
  // }

  loadUsers() {
    this.authService.getAllUsers().subscribe({
      next: res => {
        // Asigna los usuarios a la variable
        this.users = res.users;
        // Imprime la variable para verificar que tiene datos
        console.log('Usuarios cargados:', this.users);
      },
      error: err => console.error('Error al cargar usuarios', err)
    });
  }

  // Método para ocultar/mostrar usuarios
  toggleUsers() {
    this.showUsers = !this.showUsers;
  }

  // Método intermedio que se llama desde el HTML
  editUser(user: any) {
    const updatedData = {
      name: 'Nuevo Nombre de Usuario'
    };

    this.updateUser(user._id, updatedData);
  }

  // Método para eliminar un usuario
  deleteUser(userId: string) {
    this.authService.updateUser(userId, { isActive: false }).subscribe({
      next: res => {
        // Elimina el usuario del array local después de la eliminación exitosa
        this.users = this.users.filter(user => user._id !== userId);
      },
      error: err => console.error('Error al eliminar usuario', err)
    });
  }

  // Método para actualizar un usuario
  updateUser(userId: string, updatedData: any) {
    this.authService.updateUser(userId, updatedData).subscribe({
      next: res => {
        // Actualiza el usuario en el array local después de la actualización exitosa
        const index = this.users.findIndex(u => u._id === userId);
        if (index !== -1) {
          this.users[index] = { ...this.users[index], ...updatedData };
        }
      },
      error: err => console.error('Error al actualizar usuario', err)
    });
  }
}