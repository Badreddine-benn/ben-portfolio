import { TestBed } from '@angular/core/testing';

import { CvPro } from './cv-pro';

describe('CvPro', () => {
  let service: CvPro;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CvPro);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
