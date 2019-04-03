package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;
import java.util.Date;

@Getter
@Setter
public class TCMInventoryStatus extends DomainBase implements Serializable {
    private long pk;
    private String title;
    private String inventoryStatus;
    private String description;
    private String businessUnit;
    private String author;
    private Date authoredAt;
    private boolean preventCheckIn;
    private boolean preventCheckOut;
    private boolean preReleaseState;
    private boolean defaultForNewAllocation;
    private boolean inActive;
    private boolean active;
}
