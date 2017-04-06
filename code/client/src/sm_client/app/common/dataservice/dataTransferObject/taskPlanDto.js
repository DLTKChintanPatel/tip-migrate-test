'use strict';

class TaskPlanDto {
    constructor() {
        this.assignTo = null;
        this.attachGrpResult = null;
        this.attachGrpTaskPlan = null;
        this.completedBy = null;
        this.dateActionDue = null;
        this.dateCompleted = null;
        this.dateExtended = null;
        this.dateInspected = null;
        this.disLongDesc = null;
        this.disposition = null;
        this.escsn = null;
        this.inspectComplete = null;
        this.inspectedBy = null;
        this.isResultTextRevised = null;
        this.ncLetter = null;
        this.ncsn = null;
        this.ncTaskPlanPk = null;
        this.preventPriorTaskEditSeq = null;
        this.skillLevel = null;
        this.taskCode = null;
        this.taskComplete = null;
        this.taskDesc = null;
        this.taskPlanMtsn = null;
        this.taskPlanType = null;
        this.taskSequence = null;
        this.tpsn = null;
    }
}

export default TaskPlanDto;
