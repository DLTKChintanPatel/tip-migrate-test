// LINT_TAG 3102488DEEFA5A9043EA0969F550E7C876F87EEBC0FF2A326E35CD58230054B1
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

public class ConditionalFormatEmailHistory extends DomainBase {
    private long cndtnlFrmtEmailHistPk;
    private long conditionalFormatId;
    private String refTableName;
    private long refTableNamePk;
    private Date processedDate;
    
    
    public void setCndtnlFrmtEmailHistPk(long cndtnlFrmtEmailHistPk) {
        this.cndtnlFrmtEmailHistPk = cndtnlFrmtEmailHistPk;
    }
    
    public long getCndtnlFrmtEmailHistPk() {
        return cndtnlFrmtEmailHistPk;
    }

    public void setConditionalFormatId(long conditionalFormatId) {
        this.conditionalFormatId = conditionalFormatId;
    }

    public long getConditionalFormatId() {
        return conditionalFormatId;
    }

    public void setRefTableName(String refTableName) {
        this.refTableName = refTableName;
    }

    public String getRefTableName() {
        return refTableName;
    }

    public void setRefTableNamePk(long refTableNamePk) {
        this.refTableNamePk = refTableNamePk;
    }

    public long getRefTableNamePk() {
        return refTableNamePk;
    }

    public void setProcessedDate(Date processedDate) {
        this.processedDate = processedDate;
    }

    public Date getProcessedDate() {
        return processedDate;
    }
}
