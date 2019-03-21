package com.tiptech.tipqadatamodel.domain;


import javax.persistence.*;
import java.io.Serializable;
import java.util.Date;
import java.util.Objects;

/**
 * @author touhid
 * ===============================================
 * T-SQL
 * ===============================================
 * create table TCM_ALLOC_STAT
 * (
 * TCM_AS_PK              BIGINT        not null
 * constraint TCM_ALLOC_STAT_pk
 * primary key nonclustered,
 * TITLE                  NVARCHAR(20)  not null,
 * DESCRIPTION            NVARCHAR(20)  not null,
 * BUSINESS_UNIT          nvarchar(3)   not null,
 * AUTHOR                 NVARCHAR(20),
 * AUTHORED_AT            DATETIME,
 * PREVENT_MATERIAL_USAGE BIT default 0 not null,
 * DEFAULT_FOR_NEW_ALLOC  BIT default 0 not null
 * )
 * go
 */
public class TCMAllocationStatus extends DomainBase implements Serializable {
    private long pk;
    private String title;
    private String description;
    private String businessUnit;

    @Column(name = "AUTHOR")
    private String author;

    @Column(name = "AUTHORED_AT")
    private Date authoredAt;

    @Column(name = "PREVENT_MATERIAL_USAGE", nullable = false)
    private boolean preventMaterialUsage;

    @Column(name = "DEFAULT_FOR_NEW_ALLOC", nullable = false)
    private boolean defaultForNewAllocation;

    public long getPk() {
        return pk;
    }

    public void setPk(long pk) {
        this.pk = pk;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAuthor() {
        return author;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public Date getAuthoredAt() {
        return authoredAt;
    }

    public void setAuthoredAt(Date authoredAt) {
        this.authoredAt = authoredAt;
    }

    public boolean isPreventMaterialUsage() {
        return preventMaterialUsage;
    }

    public void setPreventMaterialUsage(boolean preventMaterialUsage) {
        this.preventMaterialUsage = preventMaterialUsage;
    }

    public boolean isDefaultForNewAllocation() {
        return defaultForNewAllocation;
    }

    public void setDefaultForNewAllocation(boolean defaultForNewAllocation) {
        this.defaultForNewAllocation = defaultForNewAllocation;
    }

    @Override
    public String toString() {
        return "TCMAllocationStatus{" +
                "pk=" + pk +
                ", title='" + title + '\'' +
                ", description='" + description + '\'' +
                ", businessUnit='" + businessUnit + '\'' +
                ", author='" + author + '\'' +
                ", authoredAt='" + authoredAt + '\'' +
                ", preventMaterialUsage=" + preventMaterialUsage +
                ", defaultForNewAllocation=" + defaultForNewAllocation +
                '}';
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof TCMAllocationStatus)) return false;
        TCMAllocationStatus that = (TCMAllocationStatus) o;
        return getPk() == that.getPk() &&
                isPreventMaterialUsage() == that.isPreventMaterialUsage() &&
                isDefaultForNewAllocation() == that.isDefaultForNewAllocation() &&
                Objects.equals(getTitle(), that.getTitle()) &&
                Objects.equals(getDescription(), that.getDescription()) &&
                getBusinessUnit().equals(that.getBusinessUnit()) &&
                Objects.equals(getAuthor(), that.getAuthor()) &&
                Objects.equals(getAuthoredAt(), that.getAuthoredAt());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getPk(), getTitle(), getDescription(), getBusinessUnit(), getAuthor(), getAuthoredAt(), isPreventMaterialUsage(), isDefaultForNewAllocation());
    }
}
