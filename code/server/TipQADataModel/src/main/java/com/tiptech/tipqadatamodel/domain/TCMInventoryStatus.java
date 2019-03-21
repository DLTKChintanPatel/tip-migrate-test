package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.EnumTypes.INVENTORY_STATUS_TYPE;

import javax.persistence.*;
import java.io.Serializable;
import java.util.Objects;

/**
 * @author touhid
 * ===============================================
 * T-SQL
 * ===============================================
 * create table TCM_INV_STAT
 * (
 * TCM_IS_PK         BIGINT        not null
 * constraint TCM_INV_STAT_pk
 * primary key nonclustered,
 * STATUS            NVARCHAR(2)   not null,
 * DESCRIPTION       NVARCHAR(20)  not null,
 * BUSINESS_UNIT     nvarchar(3)   not null,
 * AUTHOR            NVARCHAR(20),
 * AUTHORED_AT       DATETIME,
 * PREVENT_CHECK_IN  BIT default 0 not null,
 * PREVENT_CHECK_OUT BIT default 0 not null,
 * ACTIVE            BIT default 0 not null
 * )
 * go
 */
@Entity
@Table(name = "TCM_INV_STAT")
public class TCMInventoryStatus extends DomainBase implements Serializable {
    @Id
    @Column(name = "TCM_IS_PK", nullable = false)
    @GeneratedValue
    private long pk;

    @Column(name = "STATUS")
    private INVENTORY_STATUS_TYPE inventoryStatus;

    @Column(name = "DESCRIPTION", nullable = false, length = 20)
    private String description;

    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    @Column(name = "AUTHOR")
    private String author;

    @Column(name = "AUTHORED_AT")
    private String authoredAt;

    @Column(name = "PREVENT_CHECK_IN", nullable = false)
    private boolean preventCheckIn;

    @Column(name = "PREVENT_CHECK_OUT", nullable = false)
    private boolean preventCheckOut;

    @Column(name = "ACTIVE", nullable = false)
    private boolean active;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof TCMInventoryStatus)) return false;
        TCMInventoryStatus that = (TCMInventoryStatus) o;
        return getPk() == that.getPk() &&
                isPreventCheckIn() == that.isPreventCheckIn() &&
                isPreventCheckOut() == that.isPreventCheckOut() &&
                isActive() == that.isActive() &&
                getInventoryStatus() == that.getInventoryStatus() &&
                Objects.equals(getDescription(), that.getDescription()) &&
                Objects.equals(getBusinessUnit(), that.getBusinessUnit()) &&
                Objects.equals(getAuthor(), that.getAuthor()) &&
                Objects.equals(getAuthoredAt(), that.getAuthoredAt());
    }

    @Override
    public int hashCode() {
        return Objects.hash(getPk(), getInventoryStatus(), getDescription(), getBusinessUnit(), getAuthor(), getAuthoredAt(), isPreventCheckIn(), isPreventCheckOut(), isActive());
    }

    public long getPk() {
        return pk;
    }

    public void setPk(long pk) {
        this.pk = pk;
    }

    public INVENTORY_STATUS_TYPE getInventoryStatus() {
        return inventoryStatus;
    }

    public void setInventoryStatus(INVENTORY_STATUS_TYPE inventoryStatus) {
        this.inventoryStatus = inventoryStatus;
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

    public String getAuthoredAt() {
        return authoredAt;
    }

    public void setAuthoredAt(String authoredAt) {
        this.authoredAt = authoredAt;
    }

    public boolean isPreventCheckIn() {
        return preventCheckIn;
    }

    public void setPreventCheckIn(boolean preventCheckIn) {
        this.preventCheckIn = preventCheckIn;
    }

    public boolean isPreventCheckOut() {
        return preventCheckOut;
    }

    public void setPreventCheckOut(boolean preventCheckOut) {
        this.preventCheckOut = preventCheckOut;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
