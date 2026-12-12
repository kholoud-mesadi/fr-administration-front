import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { User } from '../user';

const users: User[] = [
  new User(0, 'mdp1', 'Doe', 'John', 23),
  new User(1, 'mdp2', 'Doe', 'Jane', 32)
];

@Component({
  selector: 'app-users-list',
  imports: [MatTableModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css'
})
export class UsersList {
  displayedColumns: string[] = [
    'id', 'lastname', 'firstname', 'age'
  ];

  dataSource = users;
}