import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: false
  };

  doughnutChartType: ChartType = 'doughnut';
  doughnutChartData = {
    labels: ['Present', 'Absent'],
    datasets: [
      {
        data: [15, 5],
        backgroundColor: ['#28a745', '#dc3545']
      }
    ]
  };

  lineChartType: ChartType = 'line';
  lineChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'Payments',
        data: [1200, 1900, 3000, 2500, 2200],
        fill: false,
        borderColor: '#007bff',
        tension: 0.4
      }
    ]
  };
}
