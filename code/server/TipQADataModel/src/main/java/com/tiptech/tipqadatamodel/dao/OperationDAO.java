package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GOperation;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryRequestDTO;
import com.tiptech.tipqadatamodel.dto.OperationCodeQueryResponseDTO;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rjw
 */
@Repository(value = "OperationDAO")
@Transactional
public class OperationDAO extends BaseDAO {

    public GOperation getOperation(String operationCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("operationCode", operationCode));
        cr.add(Restrictions.eq("RStatus", "A"));

        return (GOperation) cr.uniqueResult();
    }
    
    public OperationCodeQueryResponseDTO getOperationCodeQueryResult(OperationCodeQueryRequestDTO request, List<String> businessUnitList){
        
        OperationCodeQueryResponseDTO response = new OperationCodeQueryResponseDTO();
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GOperation.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        
        if(!isNullorEmpty(request.getOperationCode())){
            if(request.getOperationCode().contains("%") || request.getOperationCode().contains("%")){
                cr.add(Restrictions.like("operationCode", request.getOperationCode()));
            }
            else{
                cr.add(Restrictions.eq("operationCode", request.getOperationCode()));
            }
        }
        
        if(!isNullorEmpty(request.getOperationDesc())){
            if(request.getOperationDesc().contains("%") || request.getOperationDesc().contains("%")){
                cr.add(Restrictions.like("operationDesc", request.getOperationDesc()));
            }
            else{
                cr.add(Restrictions.eq("operationDesc", request.getOperationDesc()));
            }
        }
        
        if(!isNullorEmpty(request.getRStatus())){
            cr.add(Restrictions.eq("RStatus", request.getRStatus()));
        }
        else{
            cr.add(Restrictions.eq("RStatus","A"));
        }
        
        if(!isNullorEmpty(request.getAppliesToIp())){
            cr.add(Restrictions.eq("appliesToIp", request.getAppliesToIp()));
        }
        
        if(!isNullorEmpty(request.getAppliesToRouting())){
            cr.add(Restrictions.eq("appliesToRouting", request.getAppliesToRouting()));
        }
        
        if(!isNullorEmpty(request.getAppliesToNc())){
            cr.add(Restrictions.eq("appliesToNc", request.getAppliesToNc()));
        }
        
        if(!isNullorEmpty(request.getAppliesToSpc())){
            cr.add(Restrictions.eq("appliesToSpc", request.getAppliesToSpc()));
        }
        
        if(!isNullorEmpty(request.getRouteCode())){
            if(request.getRouteCode().contains("%") || request.getRouteCode().contains("%")){
                cr.add(Restrictions.like("routeCode", request.getRouteCode()));
            }
            else{
                cr.add(Restrictions.eq("routeCode", request.getRouteCode()));
            }
        }
        
        if(!isNullorEmpty(request.getLaunchExternalType())){
            cr.add(Restrictions.eq("launchExternalType", request.getLaunchExternalType()));
        }
        
        
        if(!isNullorEmpty(request.getOpControlFromHost())){
            cr.add(Restrictions.eq("opControlFromHost", request.getOpControlFromHost()));
        }

        if(!isNullorEmpty(request.getOpControlInspection())){
            cr.add(Restrictions.eq("opControlInspection", request.getOpControlInspection()));
        }
        
        if(!isNullorEmpty(request.getOpControlManufacturing())){
            cr.add(Restrictions.eq("opControlManufacturing", request.getOpControlManufacturing()));
        }
        
        if(!isNullorEmpty(request.getOpControlOsp())){
            cr.add(Restrictions.eq("opControlOsp", request.getOpControlOsp()));
        }
        
        if(!isNullorEmpty(request.getReworkStep())){
            cr.add(Restrictions.eq("reworkStep", request.getReworkStep()));
        }
        
        List<GOperation> resultList = cr.list();
        response.setOperationCodeList(resultList);
        
        return response;
    
    }
    
   
}
