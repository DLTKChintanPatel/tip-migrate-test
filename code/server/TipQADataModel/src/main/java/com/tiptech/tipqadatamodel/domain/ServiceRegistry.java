// LINT_TAG 8C95894D527992158D9E05189A7138E88ADFDC5ED950E5BDF7AF38EA2378BCDB
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;


/**
 * @author touhid
 */
public class ServiceRegistry {
    private String id;
    private Date createdAt;
    private Date updatedAt;


    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public Date getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Date updatedAt) {
        this.updatedAt = updatedAt;
    }
}