// LINT_TAG C85B41F16ECE47DE0A178083FB29E3B550ACB701F446F4DD86097791C5DAEF9B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpcMachines;
import com.tiptech.tipqadatamodel.dto.SpcMachineListRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import static java.util.Objects.isNull;

/**
 *
 * @author lgh
 */
@Repository(value = "SpcMachineDAO")
@Transactional
public class SpcMachineDAO extends BaseDAO {

    @Autowired
    private SessionFactory sessionFactory;

    public List<SpcMachines> listSpcMachines(List<String> businessUnits, SpcMachineListRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcMachines> criteria = builder.createQuery(SpcMachines.class);
        Root<SpcMachines> root = criteria.from(SpcMachines.class);
        final List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnits));

        if (!StringHelper.isNullorEmpty(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }

        if (!StringHelper.isNullorEmpty(req.getMachine())) {
            if (req.getMachine().contains("%") || req.getMachine().contains("_")) {
                predicates.add(builder.like(root.get("machine"), req.getMachine()));
            } else {
                predicates.add(builder.equal(root.get("machine"), req.getMachine()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getMachineDesc())) {
            if (req.getMachineDesc().contains("%") || req.getMachineDesc().contains("_")) {
                predicates.add(builder.like(root.get("machineDesc"), req.getMachineDesc()));
            } else {
                predicates.add(builder.equal(root.get("machineDesc"), req.getMachineDesc()));
            }
        }

        criteria.orderBy(builder.asc(root.get("machine")));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcMachines> machines = session.createQuery(criteria).getResultList();
        if (isNull(machines)) {
            return new ArrayList<>();
        } else {
            return machines;
        }
    }

    public void updateSaveSpcMachine(SpcMachines machine, boolean isNew) throws SQLException {
        Session session = sessionFactory.getCurrentSession();
        machine.setDateRevised(dateUtils.getCurrentUTCDate());
        if (isNew) {
            machine.setRStatus("A");
            session.save(machine);
        } else {
            session.update(machine);
        }
    }
    
    public SpcMachines getMachineCode (String value, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "machine", value));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(SpcMachines.class, conditions);
    }
}
