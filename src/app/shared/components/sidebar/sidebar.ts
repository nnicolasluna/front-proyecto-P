import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [MatIconModule, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  menuItems = [
    { link: '#', icon: 'home', text: 'Home' },
    { link: '#', icon: 'person', text: 'Perfil' },
    { link: '#', icon: 'group', text: 'Usuarios' },
    { link: '#', icon: 'article', text: 'Reportes' },
    { link: '#', icon: 'logout', text: 'Cerrar sesión' },
  ];
}
