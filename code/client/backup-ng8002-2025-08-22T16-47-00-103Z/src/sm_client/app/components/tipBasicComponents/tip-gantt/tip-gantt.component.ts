import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { DxGanttComponent } from 'devextreme-angular';
// TODO: Fix hlog import - import $log from "hlog";
import * as lodash from 'lodash';
import moment from 'moment';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import { GanttChartDataDTO } from 'src/sm_client/app/common/dataservice/dto/ganttChartDataDTO.model';
import { GanttChartExportRequestDTO } from 'src/sm_client/app/common/dataservice/dto/ganttChartExportRequestDTO.model';
import { LabelValuePairDTO } from 'src/sm_client/app/common/dataservice/dto/labelValuePairDTO.model';
import { TipGanttConfig, TipGanttDefaultConfigOptions, TipGanttDependency, TipGanttExportConfig, TipGanttId, TipGanttTask } from './tip-gantt.types';
import { CommonModule } from '@angular/common';
import { DxGanttModule } from 'devextreme-angular';
import { DxGanttModule } from 'devextreme-angular/ui/gantt';

@Component({
  selector: 'tip-gantt',
  templateUrl: './tip-gantt.component.html',
  styleUrls: ['./tip-gantt.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    DxGanttModule
  ]
})
export class TipGanttComponent implements OnInit {
  static APPEND_SPACE = " ";
  @Input() ganttContainer: string;
  @Input() ganttConfig: TipGanttConfig = TipGanttComponent.getGanttDefaultConfig(() => this, null);
  /** enums.TIP_GANTT_THEME */
  @Input() theme: string;
  @Input() readOnly: boolean;

  @ViewChild(DxGanttComponent) ganttComponent: DxGanttComponent;

  constructor() { }

  ngOnInit(): void {
  }

  getGanttInstance() {
    return this.ganttComponent.instance;
  }

  getGanttTasks(): TipGanttTask[] {
    let ganttInstance = this.getGanttInstance();
    let taskList = [];
    if (ganttInstance) {
      taskList = (ganttInstance as any)._tasks;
    }
    return taskList;
  }

  static getGanttDefaultConfig(
    tipGanttComponentGetter: () => TipGanttComponent,
    angularDataService: AngularDataService,
    { showProgressLine, currentProgressDate, exportConfig }: TipGanttDefaultConfigOptions = {
      "showProgressLine": false,
      "currentProgressDate": undefined,
      "exportConfig": {
        "headerFields": [],
        "footerFields": [],
        "exportGanttToPdfOnClick": null
      }
    }) {
    let toolbarItems: TipGanttConfig["toolbar"]["items"] = [
      "zoomIn",
      "zoomOut"
    ];
    if (exportConfig) {
      const exportItems: TipGanttConfig["toolbar"]["items"] = [
        "separator",
        {
          "widget": "dxButton",
          "options": {
            "text": "Export to PDF",
            "icon": "export",
            "stylingMode": "text",
            "onClick": () => {
              if (exportConfig.exportGanttToPdfOnClick) {
                exportConfig.exportGanttToPdfOnClick();
              } else {
                TipGanttComponent.exportGanttToPdf(tipGanttComponentGetter(), exportConfig, angularDataService);
              }
            }
          }
        }
      ];
      toolbarItems.push(...exportItems);
    }
    const ganttDefaultConfig: TipGanttConfig = {
      "tasks": {
        "dataSource": []
      },
      "dependencies": {
        "dataSource": []
      },
      "resources": {
        "dataSource": []
      },
      "resourceAssignments": {
        "dataSource": []
      },
      "editing": {
        "enabled": false
      },
      "taskTitlePosition": 'none', // 'inside' | 'outside'| 'none'
      "showRowLines": false,
      "height": 500,
      "toolbar": {
        "items": toolbarItems
      },
      "columns": [],
    };
    if (showProgressLine) {
      ganttDefaultConfig.stripLines = [{
        "title": "Progress Line",
        "start": currentProgressDate,
        "cssClass": "progress-line"
      }];
    }
    return ganttDefaultConfig;
  }

  static getRequestParamsForExport(taskList: TipGanttTask[], headerFields: LabelValuePairDTO[], footerFields: LabelValuePairDTO[]): GanttChartExportRequestDTO {
    let ganttChartTaskData: GanttChartDataDTO[] = taskList.map(task => {
      return {
        "id": task.id,
        "parentId": task.parentId,
        "start": task.start ? moment(task.start).format('MM/DD/YYYY HH:mm:ss') : undefined,
        "end": task.end ? moment(task.end).format('MM/DD/YYYY HH:mm:ss') : undefined,
        "task": task.title,
        "percentage": task.progress / 100.0,
        "color": task.color //This color is being used to populate color in the gantt chart report.
      };
    });
    return {
      "ganttChartTaskData": ganttChartTaskData,
      headerFields,
      footerFields
    };
  }

  static exportGanttToPdf(ganttComponent: TipGanttComponent,
    exportConfig: TipGanttExportConfig = {
      "headerFields": [],
      "footerFields": [],
      "tasks": null
    }, angularDataService: AngularDataService) {
    let tasks = exportConfig.tasks;
    if (!tasks) {
      tasks = ganttComponent.getGanttTasks();
    }
    if (angularDataService != null) {
      // TODO: Fix hlog usage - $log.info(tasks, exportConfig);
      let taskListWithUniqueTaskTitle = TipGanttComponent.appendSpaceToMakeUniqueTaskTitle(tasks);
      let params = TipGanttComponent.getRequestParamsForExport(taskListWithUniqueTaskTitle, exportConfig.headerFields, exportConfig.footerFields);
      angularDataService.exportGanttChart(params).subscribe(result => {
        let contentDispositionHeader = result.headers.get('Content-Disposition');
        let fileName = contentDispositionHeader.split(';')[1].trim().split('=')[1].slice(1, -1);
        let file = result.body;
        let dllink = document.createElement('a');
        dllink.href = window.URL.createObjectURL(file);
        dllink.setAttribute("download", fileName);
        document.body.appendChild(dllink);
        dllink.click();
        document.body.removeChild(dllink);
      });
    } else {
      // TODO: Fix hlog usage - $log.info("Report cannot be exported. No angular data service found.");
    }
  }

  static appendSpaceToMakeUniqueTaskTitle(taskList: TipGanttTask[]) {
    let taskListWithUniqueTaskTitle = taskList ? lodash.cloneDeep(taskList) : [];
    let taskMap = new Map();
    taskListWithUniqueTaskTitle.forEach(taskPlan => {
      if (taskMap.has(taskPlan.title)) {
        let updatedTitle = taskMap.get(taskPlan.title) + TipGanttComponent.APPEND_SPACE;
        taskMap.set(taskPlan.title, updatedTitle);
        taskPlan.title = updatedTitle;
      } else {
        taskMap.set(taskPlan.title, taskPlan.title);
      }
    });
    return taskListWithUniqueTaskTitle;
  }

  /**
   *
   * @param {*} id unique id of task
   * @param {*} parentId id of parent task
   * @param {*} title title of the task
   * @param {*} startTime start time of the task
   * @param {*} endTime end time of the task
   * @param {*} progress range 0 to 100, current progress of the task
   * @param {*} color intended color of the bar
   * @param {*} milestoneTime time value specified for a milestone task(Diamond on the chart)
   * @param {*} completed boolean whether the task is completed or not
   */
  //TODO: some properties was deleted
  static makeGanttTask(id: TipGanttId, parentId: TipGanttId, title: string, startTime: Date|string, endTime: Date|string, progress: number, color: string, milestoneTime: Date|string, completed: boolean): TipGanttTask {
    if (!startTime && !endTime) {
      return {
        id,
        parentId,
        title,
        'start': undefined,
        'end': undefined,
        progress,
        'color': undefined,
      };
    } else if (startTime && (!endTime || new Date(startTime) < new Date(endTime))) {
      return {
        id,
        parentId,
        title,
        'start': new Date(startTime),
        'end': endTime ? new Date(endTime) : undefined,
        progress,
        'color': color,
      };
    } else if (milestoneTime || (startTime && endTime && moment(startTime).isSame(endTime))) {
      return {
        id,
        parentId,
        title,
        'start': milestoneTime ? new Date(milestoneTime) : new Date(startTime),
        'end': milestoneTime ? new Date(milestoneTime) : new Date(endTime),
        'color': completed ? '#000000' : '#3693F8',
      };
    }
  }

  static makeGanttTaskDependency(id, predecessorId, successorId, type): TipGanttDependency {
    return { id, predecessorId, successorId, type };
  }

}
