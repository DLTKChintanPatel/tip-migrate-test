// LINT_TAG 6A257F0335BFF6569528ED1A3B49731685D8DB5082311AA2AD1876E9D5AE9226
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SpcMachines;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineDeleteOrReactivateRequestDTO;
import com.tiptech.tipqadatamodel.dto.SpcMachineListRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.MESSAGE_TYPE;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import static java.util.Objects.isNull;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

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
        
        if(!StringHelper.isNullorEmpty(req.getRStatus())) {
            predicates.add(builder.equal(root.get("RStatus"), req.getRStatus()));
        }
        
        if(!StringHelper.isNullorEmpty(req.getMachine())){
            if(req.getMachine().contains("%") || req.getMachine().contains("_")){
                predicates.add(builder.like(root.get("machine"), req.getMachine()));
            }else{
                predicates.add(builder.equal(root.get("machine"), req.getMachine()));
            }
        }
        
        if(!StringHelper.isNullorEmpty(req.getMachineDesc())){
            if(req.getMachineDesc().contains("%") || req.getMachineDesc().contains("_")){
                predicates.add(builder.like(root.get("machineDesc"), req.getMachineDesc()));
            }else{
                predicates.add(builder.equal(root.get("machineDesc"), req.getMachineDesc()));
            }
        }
        
        criteria.orderBy(builder.asc(root.get("machine")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcMachines> machines = session.createQuery(criteria).getResultList();
        if(isNull(machines)) {
            return new ArrayList<>();
        } else {
            return machines;
        }
    }
    
    public void updateSaveSpcMachine(SpcMachines machine, boolean isNew) {
        Session session = sessionFactory.getCurrentSession();
        if(isNew) {
            machine.setRStatus("A");
            session.save(machine);
        } else {
            session.update(machine);
        }
    }
    
    public BaseDTO deleteOrReactivateSpcMachine(SpcMachineDeleteOrReactivateRequestDTO request) {
        BaseDTO response = new BaseDTO();
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<SpcMachines> criteria = builder.createQuery(SpcMachines.class);
        Root<SpcMachines> root = criteria.from(SpcMachines.class);
        final List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("businessUnit"), request.getBusinessUnit()));
        predicates.add(builder.equal(root.get("machine"), request.getMachine()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<SpcMachines> recordList = session.createQuery(criteria).getResultList();
        if(!isNull(recordList) && !recordList.isEmpty()) {
            SpcMachines record = recordList.get(0);
            if("A".equals(record.getRStatus())) {
                record.setRStatus("I");
            } else {
                record.setRStatus("A");
            }
            session.update(record);
        } else {
            response.setMessage("MACHINE_CODE_NOT_FOUND");
            response.setMessageType(MESSAGE_TYPE.ERROR);
        }
        return response;
    }
}
