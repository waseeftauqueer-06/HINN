import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Announcement {
  title: string;
  htmlContent: string;  // ← was: postedDate
  createdAt: string;    // ← was: textColor
                        // ← remove: bodyContent
}

@Injectable({
  providedIn: 'root'
})
export class AnnouncementService {

  private apiUrl = 'http://localhost:5152/api/announcement';

  constructor(private http: HttpClient) {}

  saveAnnouncement(data: Announcement): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}