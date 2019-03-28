package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.util.EnumTypes.INVENTORY_STATUS_TYPE;
import lombok.Getter;
import lombok.Setter;

import javax.persistence.Column;
import javax.persistence.GeneratedValue;
import javax.persistence.Id;
import java.io.Serializable;

@Getter
@Setter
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
}
