import { Component, Input, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import {MatTableModule} from '@angular/material/table';

export interface TableColumn {
  columnDef: string; // propiedad del objeto (ej: "name")
  header: string; // nombre visible en la cabecera
  cell?: (element: any) => string; // función opcional para render custom
}
@Component({
  selector: 'app-table',
  imports: [MatPaginator, MatSort, MatTableModule],
  templateUrl: './table.html',
  styleUrl: './table.scss',
})
export class Table implements AfterViewInit {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() enablePagination = true;

  dataSource = new MatTableDataSource<any>();
  displayedColumns: string[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit() {
    this.dataSource.data = this.data;
    this.displayedColumns = this.columns.map((c) => c.columnDef);
    if (this.enablePagination) this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
}
