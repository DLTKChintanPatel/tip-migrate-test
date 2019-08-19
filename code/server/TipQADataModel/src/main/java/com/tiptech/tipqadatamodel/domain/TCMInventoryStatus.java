// LINT_TAG 2A8780E278696531AF5F1845F86218DBB3B9A3D2F0B415E0E4A57FC5BF62D9FC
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
    private String alwTransAllocLabWorkOnly;
}
