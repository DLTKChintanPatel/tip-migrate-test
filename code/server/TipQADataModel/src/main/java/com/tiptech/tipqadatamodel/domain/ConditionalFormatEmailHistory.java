// LINT_TAG 3102488DEEFA5A9043EA0969F550E7C876F87EEBC0FF2A326E35CD58230054B1
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CONDTNL_FRMT_EMAIL_HIST")
public class ConditionalFormatEmailHistory extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CONDTNL_FRMT_EMAIL_HIST_PK")
    private long cndtnlFrmtEmailHistPk;
    @Column(name = "CONDITIONAL_FORMAT_ID", nullable = false)
    private long conditionalFormatId;
    @Column(name = "REF_TABLE_NAME", nullable = false, length = 30)
    private String refTableName;
    @Column(name = "REF_TABLE_NAME_PK", nullable = false)
    private long refTableNamePk;
    @Column(name = "PROCESSED_DATE", nullable = false, length = 8)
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