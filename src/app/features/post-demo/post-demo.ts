import { Component } from '@angular/core';
import { Api } from '../../core/services/api';
import { CommonModule } from '@angular/common';
import { User } from '../../core/utils/data-type';


@Component({
  selector: 'app-post-demo',
  imports: [CommonModule],
  templateUrl: './post-demo.html',
  styleUrl: './post-demo.scss'
})
export class PostDemo {
  response!: User | null;
 
  constructor(
    private api: Api
  ) {}
 
  sendRequest() {
    this.response = null
    this.api.createPost({ title: 'Mr.', name: 'Jack', userId: 101 })
      .subscribe((res:User) => this.response = res);
  }
}
