import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ArticleModel } from '../../models/article.mode';
import { ModalService } from '../../services/modal.service';

@Component({
  selector: 'app-article-modal',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './article-modal.component.html',
  styleUrl: './article-modal.component.css',
})
export class ArticleModalComponent implements OnInit {
  @Input() mode: 'add' | 'edit' = 'add';
  @Input() article!: ArticleModel | null;
  @Output() saved = new EventEmitter<ArticleModel>();

  private readonly fb = inject(FormBuilder);
  private readonly modalService = inject(ModalService);

  form!: FormGroup;

  initForm(): FormGroup {
    return this.fb.group({
      title: [this.article?.title || '', Validators.required],
      text: [
        this.article?.text || '',
        [Validators.required, Validators.minLength(10)],
      ],
    });
  }

  saveArticle() {
    if (this.mode === 'edit')
      return this.saved.emit({ ...this.form.value, id: this.article?.id });
    else
      return this.saved.emit({ ...this.form.value, id: crypto.randomUUID() });
  }

  closeModal() {
    this.modalService.close();
  }

  ngOnInit() {
    this.form = this.initForm();
  }
}
