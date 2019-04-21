// LINT_TAG 2D58191C02E1AF1847A873C5636B69572BF82F50418D0A91C367A2C0057EFD0D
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
    private String status;
    private String description;
    private String businessUnit;
    private String author;
    private Date authoredAt;
    private String preventCheckIn;
    private String preventCheckOut;
    private String preReleaseState;
    private String defaultForNew;
    private String inActive;
    private String active;
}
