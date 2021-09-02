// LINT_TAG CBE4FE99CE828B247DE52C2A86D72D921B0CDA098E6D083E03B8432410AB18CB
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class RiPriorityWithNamesDTO {


    private long riPriorityPk;
    private String partNumber;
    private String poNumber;
    private Long lineNumber;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateAdded;
    private String addedBy;
    private String addedByName;
    @JsonSerialize(using = JsonDateSerializer.class)
    @JsonDeserialize(using = JsonDateDeserializer.class)
    private Date clearDate;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date editDate;
    private String editBy;
    private String editByName;
    private String inspPriority;
    private String businessUnit;
    private long riPrioritySn;
    private String project;
   
    public long getRiPriorityPk() {
        return this.riPriorityPk;
    }
    
    public void setRiPriorityPk(long riPriorityPk) {
        this.riPriorityPk = riPriorityPk;
    }
    public String getPartNumber() {
        return this.partNumber;
    }
    
    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }
    public String getPoNumber() {
        return this.poNumber;
    }
    
    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }
    public Long getLineNumber() {
        return this.lineNumber;
    }
    
    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }
    public Date getDateAdded() {
        return this.dateAdded;
    }
    
    public void setDateAdded(Date dateAdded) {
        this.dateAdded = dateAdded;
    }
    public String getAddedBy() {
        return this.addedBy;
    }
    
    public void setAddedBy(String addedBy) {
        this.addedBy = addedBy;
    }

    public String getAddedByName() {
        return addedByName;
    }

    public void setAddedByName(String addedByName) {
        this.addedByName = addedByName;
    }
    
    public Date getClearDate() {
        return this.clearDate;
    }
    
    public void setClearDate(Date clearDate) {
        this.clearDate = clearDate;
    }
    
    public Date getEditDate() {
        return this.editDate;
    }
    
    public void setEditDate(Date editDate) {
        this.editDate = editDate;
    }
    
    public String getEditBy() {
        return this.editBy;
    }

    public String getEditByName() {
        return editByName;
    }

    public void setEditByName(String editByName) {
        this.editByName = editByName;
    }
    
    public void setEditBy(String editBy) {
        this.editBy = editBy;
    }
    public String getInspPriority() {
        return this.inspPriority;
    }
    
    public void setInspPriority(String inspPriority) {
        this.inspPriority = inspPriority;
    }
    public String getBusinessUnit() {
        return this.businessUnit;
    }
    
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    public long getRiPrioritySn() {
        return this.riPrioritySn;
    }
    
    public void setRiPrioritySn(long riPrioritySn) {
        this.riPrioritySn = riPrioritySn;
    }
    public String getProject() {
        return this.project;
    }
    
    public void setProject(String project) {
        this.project = project;
    }

    @Override
    public String toString() {
        return "RiPriorityWithNamesDTO{" + "riPriorityPk=" + riPriorityPk + ", partNumber=" + partNumber + ", poNumber=" + poNumber + ", lineNumber=" + lineNumber + ", dateAdded=" + dateAdded + ", addedBy=" + addedBy + ", addedByName=" + addedByName + ", clearDate=" + clearDate + ", editDate=" + editDate + ", editBy=" + editBy + ", editByName=" + editByName + ", inspPriority=" + inspPriority + ", businessUnit=" + businessUnit + ", riPrioritySn=" + riPrioritySn + ", project=" + project + '}';
    }




}


