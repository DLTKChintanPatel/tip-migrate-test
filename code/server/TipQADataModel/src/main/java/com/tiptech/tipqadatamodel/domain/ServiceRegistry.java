// LINT_TAG 49BB2B3C7D9D5E36E5291F1331BDE399043B8E4A8F2F00DE2504F5F0DFED20A9
package com.tiptech.tipqadatamodel.domain;

import lombok.Getter;
import lombok.Setter;


/**
 * @author touhid
 */
@Getter
@Setter
public class ServiceRegistry {
    private long id;
    private String ipAddress;
    private int portAddress;
    private long createdAt;
    private long updatedAt;
}