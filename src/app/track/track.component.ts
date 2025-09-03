import { Component, OnInit } from '@angular/core';
import { TrackService } from 'src/app/track.service';

@Component({
  selector: 'app-track',
  templateUrl: './track.component.html',
  styleUrls: ['./track.component.scss']
})
export class TrackComponent implements OnInit {
  trackingdata: any;
  save_spin: boolean = true;


  constructor(private service: TrackService) { }

  ngOnInit(): void {
   
    this.track();
  }
 track(): void {
    this.service.gettrack().subscribe({
      next: (response) => {
       
        this.trackingdata = response['data'].status_history.map((item: any) => {
          const dateObj = new Date(item.timestamp); // Adjust to your field
          return {
            ...item,
            day: dateObj.toLocaleString('en-US', { weekday: 'long' }),
            date: dateObj.toLocaleDateString('en-US', { day: '2-digit', month: 'long', year: 'numeric' }),
            time: dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) + ' (UTC)',
          };
        });
        this.save_spin=false;
        
     
      },
    
    
    });
  }

}
