import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDemo } from './post-demo';

describe('PostDemo', () => {
  let component: PostDemo;
  let fixture: ComponentFixture<PostDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
