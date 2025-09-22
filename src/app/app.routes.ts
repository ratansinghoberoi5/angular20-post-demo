import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { PostDemo } from './features/post-demo/post-demo';
 
export const routes: Routes = [
  { path: '', component: Home },
  { path: 'post-demo', component: PostDemo }
];