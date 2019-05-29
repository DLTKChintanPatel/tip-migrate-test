// LINT_TAG 66452C3E796ABDAE14DC38D56AA10F059CEF92F166B29C0E3C62A9ED615A3E67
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
