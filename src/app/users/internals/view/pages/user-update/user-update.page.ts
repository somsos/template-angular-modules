import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { first, tap } from 'rxjs';
import { IUserDto } from '../../../commons/IUserDto';
import { UsersService } from '../../../domain/UsersService';
import { UserUIHelper } from '../../helpers/UserUIHelper';

@Component({
    selector: 'user-update-page',
    templateUrl: './user-update.page.html',
    styleUrl: './user-update.page.scss',
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class UserUpdatePage {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _uiHelper = inject(UserUIHelper);
  private readonly _srv = inject(UsersService);

  public readonly found$ = this._uiHelper.findUserByIdParam(this._activatedRoute)
    .pipe(tap((f) => { console.log("found", f) }));


  onUserSubmit(newInfo: IUserDto) {
    this._srv.update(newInfo).pipe(first()).subscribe({
      complete: () => {
          this._uiHelper.goToUsers();
      },
    })
  }


}
