import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { ModalService } from '../../services/modal.service';
import { ArticleModel } from '../../models/article.mode';

@Component({
  selector: 'app-delete',
  standalone: true,
  imports: [],
  templateUrl: './delete.component.html',
  styleUrl: './delete.component.css'
})
export class DeleteComponent {
  private readonly modalService = inject(ModalService);
  @Input() article!: ArticleModel;
  @Output() delete = new EventEmitter<string>();

  deleteArticle(): void {
    this.delete.emit((this.article?.id));
  }
  closeModal(): void {
    this.modalService.close();
  }
}
