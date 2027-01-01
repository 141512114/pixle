import {ComponentFixture, TestBed} from '@angular/core/testing';

import {PixGameComponent} from './pix-game.component';
import {GameManager} from './game.manager';
import {MISSING_PIXLE_MSG} from './popup.messages';

describe('PixGameComponent', () => {
  let component: PixGameComponent;
  let fixture: ComponentFixture<PixGameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PixGameComponent]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PixGameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('reports missing pixle data once the storage notice is closed', async () => {
    const element: HTMLElement = fixture.nativeElement;
    GameManager.pixle_image = [];

    [...element.querySelectorAll<HTMLElement>('.cookie-alert-popup button')]
      .find((button) => button.textContent?.trim() === 'Decline')!
      .click();
    await fixture.whenStable();

    const popup = element.querySelector<HTMLElement>('.match-status-popup .component-popup-message')!;
    expect(popup.classList).not.toContain('close');
    expect(popup.textContent).toContain(MISSING_PIXLE_MSG.headline);
  });
});
