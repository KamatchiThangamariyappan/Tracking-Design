import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders ,HttpParams} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TrackService {

  constructor(private http: HttpClient) { }
  gettrack(): Observable<any> {
    return this.http.get(
      //`http://45.118.162.26:81/freight_connect/origin_php/origin_api/index.php/multi_tracking_web?track_number=${invoice_no}&type=${type}`
      "https://book.cargoforce.com/master/Master_php/index.php/get_track_142?track_number=AA8574"
    );
  }

}
