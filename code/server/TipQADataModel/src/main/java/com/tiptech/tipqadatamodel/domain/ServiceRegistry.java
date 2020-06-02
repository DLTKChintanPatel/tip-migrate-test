// LINT_TAG 58023DA26B0EE467605047394BE4A8F8EA065BCF55610729216D2574FDF7B77A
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