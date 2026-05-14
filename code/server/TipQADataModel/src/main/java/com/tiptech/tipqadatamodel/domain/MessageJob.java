// LINT_TAG C25A45EE8C739EDE2FD5B349BDD029519CCB33D2D8C1B7B64109E8AEF71F66CE
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;

import jakarta.persistence.Basic;
import jakarta.persistence.Column;
import jakarta.persistence.FetchType;
import jakarta.persistence.Lob;
import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 * @author touhid
 */
@AllArgsConstructor
@Entity
@Table(name = "MSG_JOB")
public class MessageJob {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "JID")
    private String id;
    @Column(name = "NID", nullable = false, length = 50)
    private String nodeId;
    @Column(name = "TOPIC", nullable = false, length = 50)
    private String topic;
    @Column(name = "CREATED", nullable = false)
    private Date createdAt;

    @JsonIgnore
    @Lob
    @Basic(fetch = FetchType.EAGER)
    @Column(name = "MSG", columnDefinition = "CLOB", nullable = false)
    private Clob msgClob;

    //Non DB fields
    @Transient
    private String message;


    public MessageJob() {
    }

    public MessageJob(String id) {
        this.setId(id);
    }

    public MessageJob(String nodeId, String topic, String message) throws SQLException {
        this.setNodeId(nodeId);
        this.setTopic(topic);
        this.setMessage(message);
    }


    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getNodeId() {
        return nodeId;
    }

    public void setNodeId(String nodeId) {
        this.nodeId = nodeId;
    }

    public String getTopic() {
        return topic;
    }

    public void setTopic(String topic) {
        this.topic = topic;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) throws SQLException {
        this.message = message;
        this.msgClob = stringToClob(message);
    }

    public Date getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public Clob getMsgClob() {
        return msgClob;
    }

    public void setMsgClob(Clob msgClob) throws SQLException {
        this.msgClob = msgClob;
        this.message = clobToString(msgClob);
    }

    public Clob stringToClob(String str) throws SQLException {
        Clob clobObject = null;
        if (str != null) {
            clobObject = new javax.sql.rowset.serial.SerialClob(str.toCharArray());
        }
        return clobObject;
    }

    public String clobToString(Clob clobObject) throws SQLException {
        String str = "";
        if (clobObject != null) {
            str = clobObject.getSubString(1, (int) clobObject.length());
        }
        return str;
    }
}