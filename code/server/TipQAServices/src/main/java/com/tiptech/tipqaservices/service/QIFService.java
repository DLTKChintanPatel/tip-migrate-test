// LINT_TAG DB6EDE6F30B0D4DB7159F0EAE1C3D620F0687099A381D5C432636146D001EE72
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.service;

import com.tiptech.tipqadatamodel.domain.GItemMaster;
import com.tiptech.tipqadatamodel.dto.SerialDTO;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Service;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import com.tiptech.tipqaservices.dto.QIFCriteriaDataDTO;
import com.tiptech.tipqaservices.dto.QIFMeasurementDataDTO;
import com.tiptech.tipqaservices.dto.QIFMeasurementResponseDTO;
import com.tiptech.tipqaservices.dto.QIFStatisticalDataDTO;
import com.tiptech.tipqaservices.dto.QIFTraceabilityDataDTO;
import java.util.HashMap;

/**
 *
 * @author mwi
 */

@Service(value = "QIFService")
@Scope("singleton")
public class QIFService {
    
    public GItemMaster getQIFPartInfo(Document doc){
        GItemMaster response =  new GItemMaster();
        String partNumber = "";
        String partRevision = "";
        
        NodeList productNodeList = doc.getElementsByTagName("Product");  
        for (int temp = 0; temp < productNodeList.getLength(); temp++) {
            Node productNode = productNodeList.item(temp);
                          
            NodeList productChildrenNodeList = productNode.getChildNodes();
            for (int productChild = 0; productChild < productChildrenNodeList.getLength(); productChild++) {
                Node productChildNode = productChildrenNodeList.item(productChild);
                if ("PartSet".equals(productChildNode.getNodeName())) {
                    NodeList partSetNodeList = productChildNode.getChildNodes();
                    for (int partSetChild = 0; partSetChild < partSetNodeList.getLength(); partSetChild++) {
                        Node partSetChildNode = partSetNodeList.item(partSetChild);
                        if ("Part".equals(partSetChildNode.getNodeName())) {
                            Node partNode = partSetChildNode;
                            if (partNode.getNodeType() == Node.ELEMENT_NODE) {
                                Element partData = (Element) partNode;
                                if (partData.getElementsByTagName("ModelNumber").getLength() > 0 &&
                                        partData.getElementsByTagName("ModelNumber").item(0).getTextContent() != null ) {
                                    partNumber = partData.getElementsByTagName("ModelNumber").item(0).getTextContent();
                                }
                                if (partData.getElementsByTagName("Version").getLength() > 0 &&
                                        partData.getElementsByTagName("Version").item(0).getTextContent() != null ) {
                                    partRevision = partData.getElementsByTagName("Version").item(0).getTextContent();
                                }
                            }
                        }
                    }                        
                }
            }
        }
        
        response.setPartNumber(partNumber.toUpperCase());
        response.setPartRevision(partRevision.toUpperCase());
        
        return response;
    }
    
    public List<SerialDTO> getQIFSerialNumbers(Document doc){
        List<SerialDTO> serialDTOList = new ArrayList<>();
        
        NodeList measurementResultsNodeList = doc.getElementsByTagName("MeasurementsResults");  
        for (int temp = 0; temp < measurementResultsNodeList.getLength(); temp++) {
            Node measurementResultsNode = measurementResultsNodeList.item(temp);
                          
            NodeList measurementChildrenNodeList = measurementResultsNode.getChildNodes();
            for (int measurementChild = 0; measurementChild < measurementChildrenNodeList.getLength(); measurementChild++) {
                Node measurementChildNode = measurementChildrenNodeList.item(measurementChild);
                if ("ActualComponentSets".equals(measurementChildNode.getNodeName())) {
                    NodeList actualComponentSetNodeList = measurementChildNode.getChildNodes();
                    for (int actualComponentSetChild = 0; actualComponentSetChild < actualComponentSetNodeList.getLength(); actualComponentSetChild++) {
                        Node actualComponentSetChildNode = actualComponentSetNodeList.item(actualComponentSetChild);
                        if ("ActualComponentSet".equals(actualComponentSetChildNode.getNodeName())) {
                            NodeList componentSetNodeList = actualComponentSetChildNode.getChildNodes();
                            for (int componentSetChild = 0; componentSetChild < componentSetNodeList.getLength(); componentSetChild++) {
                                Node componentSetChildNode = componentSetNodeList.item(componentSetChild);
                                if ("ActualComponent".equals(componentSetChildNode.getNodeName())) {
                                    Node actualComponentNode = actualComponentSetChildNode;
                                    if (actualComponentNode.getNodeType() == Node.ELEMENT_NODE) {
                                        Element actualComponentData = (Element) actualComponentNode;
                                        if (actualComponentData.getElementsByTagName("SerialNumber").getLength() > 0 &&
                                                actualComponentData.getElementsByTagName("SerialNumber").item(0).getTextContent() != null ) {
                                            SerialDTO serialData = new SerialDTO();
                                            serialData.setSerialNum(actualComponentData.getElementsByTagName("SerialNumber").item(0).getTextContent().toUpperCase());
                                            serialDTOList.add(serialData);
                                        }
                                    }
                                }
                            }
                        }
                    }                        
                }
            }
        }
        
        return serialDTOList;
    }
    
    public QIFStatisticalDataDTO getQIFStatisticalData(Document doc) {
        
        QIFStatisticalDataDTO statisticalData = new QIFStatisticalDataDTO();
        
        NodeList statisticsNodeList = doc.getElementsByTagName("Statistics");  
            
        for (int temp = 0; temp < statisticsNodeList.getLength(); temp++) {
            Node statNode = statisticsNodeList.item(temp);
                            
            NodeList statChildrenNodeList = statNode.getChildNodes();
            for (int statChild = 0; statChild < statChildrenNodeList.getLength(); statChild++) {
                Node statChildNode = statChildrenNodeList.item(statChild);
                if ("StatisticalStudiesResults".equals(statChildNode.getNodeName())) {
                    NodeList statResultsNodeList = statChildNode.getChildNodes();
                    for (int statResults = 0; statResults < statResultsNodeList.getLength(); statResults++) {
                        Node statResultsNode = statResultsNodeList.item(statResults); 
                        if ("FirstArticleStudyResults".equals(statResultsNode.getNodeName())) {
                            NodeList firstArticleNodeList = statResultsNode.getChildNodes();
                            for (int firstArticleResults = 0; firstArticleResults < firstArticleNodeList.getLength(); firstArticleResults++) {
                                Node firstArticleNode = firstArticleNodeList.item(firstArticleResults);
                                if ("InspectionTraceability".equals(firstArticleNode.getNodeName())) {
                                    Node inspectionTraceabiltyNode = firstArticleNode;
                                    if (inspectionTraceabiltyNode.getNodeType() == Node.ELEMENT_NODE) {
                                        Element inspectionTraceability = (Element) inspectionTraceabiltyNode; 
                                        if (inspectionTraceability.getElementsByTagName("InspectionStart").getLength() > 0 &&
                                                inspectionTraceability.getElementsByTagName("InspectionStart").item(0).getTextContent() != null ) {
                                            statisticalData.setInspectionStart(inspectionTraceability.getElementsByTagName("InspectionStart").item(0).getTextContent());
                                        }
                                    }
                                    NodeList inspectionTraceNodeList = inspectionTraceabiltyNode.getChildNodes();
                                    for (int inspectionTrace = 0; inspectionTrace < inspectionTraceNodeList.getLength(); inspectionTrace++) {
                                        Node inspectionTraceNode = inspectionTraceNodeList.item(inspectionTrace);
                                        if ("CustomerOrganization".equals(inspectionTraceNode.getNodeName())) {
                                            Node customerOrganizationNode = inspectionTraceNode;
                                            if (customerOrganizationNode.getNodeType() == Node.ELEMENT_NODE) {
                                                Element customerOrganization = (Element) customerOrganizationNode;
                                                if (customerOrganization.getElementsByTagName("CustomerNumber").getLength() > 0 &&
                                                        customerOrganization.getElementsByTagName("CustomerNumber").item(0).getTextContent() != null ) {
                                                    statisticalData.setCustomerNumber(customerOrganization.getElementsByTagName("CustomerNumber").item(0).getTextContent().toUpperCase());
                                                }
                                            }
                                        }                                            
                                    }
                                }                                   
                            }
                        } 
                    }
                }
            }
        }
        
        return statisticalData;
    }
    
    public List<QIFCriteriaDataDTO> getQIFCriteriaData(Document doc) {
        List<QIFCriteriaDataDTO> qifCriteriaDataDTOList = new ArrayList<>();
        
        QIFCriteriaDataDTO qifCriteriaDataDTO = null;
        
        NodeList characteristicsNodeList = doc.getElementsByTagName("Characteristics");
        Node characteristicDefinitionsNode = null;
        Node characteristicNominalsNode = null;
        Node characteristicItemsNode = null;
        String characteristicNominalId = null;
        String characteristicDefinitionId = null;
                
        for (int temp = 0; temp < characteristicsNodeList.getLength(); temp++) {
            Node characteristicsNode = characteristicsNodeList.item(temp);
            
            NodeList characteristicsChildNodeList = characteristicsNode.getChildNodes();
            for (int characteristicChild = 0; characteristicChild < characteristicsChildNodeList.getLength(); characteristicChild++) {
                Node characteristicsChildNode = characteristicsChildNodeList.item(characteristicChild);
                if ("CharacteristicDefinitions".equals(characteristicsChildNode.getNodeName())) {
                    characteristicDefinitionsNode = characteristicsChildNode;                
                }
                if ("CharacteristicNominals".equals(characteristicsChildNode.getNodeName())) {
                    characteristicNominalsNode = characteristicsChildNode;
                }
                if ("CharacteristicItems".equals(characteristicsChildNode.getNodeName())) {
                    characteristicItemsNode = characteristicsChildNode;
                }
            }
        }
        
        if (characteristicItemsNode != null) {
            NodeList characteristicItemNodeList = characteristicItemsNode.getChildNodes();
            for (int itemChild = 0; itemChild < characteristicItemNodeList.getLength(); itemChild++) {
                Node itemChildNode = characteristicItemNodeList.item(itemChild);
                if (("LinearCoordinateCharacteristicItem".equals(itemChildNode.getNodeName()) ||
                        "UserDefinedAttributeCharacteristicItem".equals(itemChildNode.getNodeName()) ||
                        "LengthCharacteristicItem".equals(itemChildNode.getNodeName()) ||
                        "RadiusCharacteristicItem".equals(itemChildNode.getNodeName()) ||
                        "DiameterCharacteristicItem".equals(itemChildNode.getNodeName())) && itemChildNode.getNodeType() == Node.ELEMENT_NODE) {
                    Element itemChildNodeData = (Element) itemChildNode;
                    qifCriteriaDataDTO = null;
                    if ( itemChildNodeData.getElementsByTagName("Name").getLength() > 0 &&
                            itemChildNodeData.getElementsByTagName("Name").item(0).getTextContent() != null ) {
                        qifCriteriaDataDTO = new QIFCriteriaDataDTO();
                        qifCriteriaDataDTO.setCritCode(itemChildNodeData.getElementsByTagName("Name").item(0).getTextContent().toUpperCase());
                    }
                    if ( qifCriteriaDataDTO != null ) {
                        if ( itemChildNodeData.getElementsByTagName("Description").getLength() > 0 &&
                                itemChildNodeData.getElementsByTagName("Description").item(0).getTextContent() != null ) {
                            qifCriteriaDataDTO.setInstText(itemChildNodeData.getElementsByTagName("Description").item(0).getTextContent());
                            qifCriteriaDataDTO.setIsInstTextRevised("T");
                            qifCriteriaDataDTO.setCritDesc("Note");
                        }
                        if ( itemChildNodeData.getElementsByTagName("CharacteristicNominalId").getLength() > 0 &&
                                itemChildNodeData.getElementsByTagName("CharacteristicNominalId").item(0).getTextContent() != null ) {
                            characteristicNominalId =  itemChildNodeData.getElementsByTagName("CharacteristicNominalId").item(0).getTextContent();
                        }
                           
                        if ( characteristicNominalId != null && characteristicNominalsNode != null) {
                            NodeList characteristicNominalsNodeList = characteristicNominalsNode.getChildNodes();
                            for ( int nominalChild = 0; nominalChild < characteristicNominalsNodeList.getLength(); nominalChild++) {
                                Node nominalChildNode = characteristicNominalsNodeList.item(nominalChild);
                                if (nominalChildNode.getNodeType() == Node.ELEMENT_NODE) {
                                    Element nominalChildNodeData = (Element) nominalChildNode;
                                    if (nominalChildNodeData.hasAttribute("id") &&
                                            nominalChildNodeData.getAttribute("id").equals(characteristicNominalId)) {
                                        if ( nominalChildNodeData.getElementsByTagName("TargetValue").getLength() > 0 &&
                                                nominalChildNodeData.getElementsByTagName("TargetValue").item(0).getTextContent() != null) {
                                            qifCriteriaDataDTO.setTarget(nominalChildNodeData.getElementsByTagName("TargetValue").item(0).getTextContent());
                                        }
                                        if ( nominalChildNodeData.getElementsByTagName("CharacteristicDefinitionId").getLength() > 0 &&
                                                nominalChildNodeData.getElementsByTagName("CharacteristicDefinitionId").item(0).getTextContent() != null ) {
                                            characteristicDefinitionId =  nominalChildNodeData.getElementsByTagName("CharacteristicDefinitionId").item(0).getTextContent();
                                        }
                                            
                                        if ( characteristicDefinitionId != null && characteristicDefinitionsNode != null) {
                                            NodeList characteristicDefinitionsNodeList = characteristicDefinitionsNode.getChildNodes();
                                            for ( int definitionChild = 0; definitionChild < characteristicDefinitionsNodeList.getLength(); definitionChild++) {
                                                Node definitionChildNode = characteristicDefinitionsNodeList.item(definitionChild);
                                                if (definitionChildNode.getNodeType() == Node.ELEMENT_NODE) {
                                                    Element definitionChildNodeData = (Element) definitionChildNode;
                                                    if (definitionChildNodeData.hasAttribute("id") &&
                                                            definitionChildNodeData.getAttribute("id").equals(characteristicDefinitionId) ) {
                                                        NodeList definitionChildNodeList = definitionChildNodeData.getChildNodes();
                                                        for (int child = 0; child < definitionChildNodeList.getLength(); child++) {
                                                            Node childNode = definitionChildNodeList.item(child);
                                                            if ("Tolerance".equals(childNode.getNodeName())) {
                                                                qifCriteriaDataDTO.setMeasurementReq("T");
                                                                qifCriteriaDataDTO.setMeasurementType("V");
                                                                if (childNode.getNodeType() == Node.ELEMENT_NODE) {
                                                                    Element childNodeData = (Element) childNode;
                                                                    if ( childNodeData.getElementsByTagName("MinValue").getLength() > 0 &&
                                                                            childNodeData.getElementsByTagName("MinValue").item(0).getTextContent() != null ) {
                                                                        qifCriteriaDataDTO.setNegativeTolerance(childNodeData.getElementsByTagName("MinValue").item(0).getTextContent());
                                                                    }
                                                                    if ( childNodeData.getElementsByTagName("MaxValue").getLength() > 0 &&
                                                                            childNodeData.getElementsByTagName("MaxValue").item(0).getTextContent() != null ) {
                                                                        qifCriteriaDataDTO.setPositiveTolerance(childNodeData.getElementsByTagName("MaxValue").item(0).getTextContent());
                                                                    }
                                                                }                            
                                                            }
                                                        }
                                                        break;
                                                    }
                                                }
                                            }
                                        }
                                        characteristicNominalId = null; 
                                        characteristicDefinitionId = null;
                                        break;
                                    }
                                }
                            }
                        }
                        if ( isNullorEmpty(qifCriteriaDataDTO.getMeasurementReq()) ){
                            qifCriteriaDataDTO.setMeasurementReq("F");
                        }
                        if ( isNullorEmpty(qifCriteriaDataDTO.getMeasurementType()) ){
                            qifCriteriaDataDTO.setMeasurementType("A");
                        }
                        if (!isNullorEmpty(qifCriteriaDataDTO.getTarget())) {
                            if (!isNullorEmpty(qifCriteriaDataDTO.getNegativeTolerance()) || !isNullorEmpty(qifCriteriaDataDTO.getPositiveTolerance())) {
                                // set tolerance control to Unilateral and calculate the specmin and specmax
                                BigDecimal target = new BigDecimal(qifCriteriaDataDTO.getTarget());
                                if (!isNullorEmpty(qifCriteriaDataDTO.getNegativeTolerance())) {
                                    BigDecimal negativeTolerance = new BigDecimal(qifCriteriaDataDTO.getNegativeTolerance());
                                    qifCriteriaDataDTO.setSpecMin(target.subtract(negativeTolerance.abs()));
                                }
                                if (!isNullorEmpty(qifCriteriaDataDTO.getPositiveTolerance())) {
                                    BigDecimal positiveTolerance = new BigDecimal(qifCriteriaDataDTO.getPositiveTolerance());
                                    qifCriteriaDataDTO.setSpecMax(target.add(positiveTolerance));
                                }
                                qifCriteriaDataDTO.setToleranceType("U");
                            } else {
                                qifCriteriaDataDTO.setToleranceType("T");
                            }
                        } else if (!isNullorEmpty(qifCriteriaDataDTO.getNegativeTolerance()) && !isNullorEmpty(qifCriteriaDataDTO.getPositiveTolerance())) {
                            qifCriteriaDataDTO.setToleranceType("M");
                            qifCriteriaDataDTO.setSpecMin(new BigDecimal(qifCriteriaDataDTO.getNegativeTolerance()));
                            qifCriteriaDataDTO.setSpecMax(new BigDecimal(qifCriteriaDataDTO.getPositiveTolerance()));
                            qifCriteriaDataDTO.setNegativeTolerance("");
                            qifCriteriaDataDTO.setPositiveTolerance("");
                        } else if (!isNullorEmpty(qifCriteriaDataDTO.getNegativeTolerance()) && isNullorEmpty(qifCriteriaDataDTO.getPositiveTolerance())) {
                            qifCriteriaDataDTO.setToleranceType("N");
                            qifCriteriaDataDTO.setSpecMin(new BigDecimal(qifCriteriaDataDTO.getNegativeTolerance()));
                            qifCriteriaDataDTO.setNegativeTolerance("");
                        } else if (isNullorEmpty(qifCriteriaDataDTO.getNegativeTolerance()) && !isNullorEmpty(qifCriteriaDataDTO.getPositiveTolerance())) {
                            qifCriteriaDataDTO.setToleranceType("X");
                            qifCriteriaDataDTO.setSpecMax(new BigDecimal(qifCriteriaDataDTO.getPositiveTolerance()));
                            qifCriteriaDataDTO.setPositiveTolerance("");
                        }

                        if ( isNullorEmpty(qifCriteriaDataDTO.getToleranceType()) ){
                            qifCriteriaDataDTO.setToleranceType("T");
                        }

                        if ( isNullorEmpty(qifCriteriaDataDTO.getCritDesc())) {
                            if ( !isNullorEmpty(qifCriteriaDataDTO.getTarget()) && (new BigDecimal(qifCriteriaDataDTO.getTarget()).compareTo(BigDecimal.ZERO) > 0) ) {
                                qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getTarget());
                            } else if ( !isNullorEmpty(qifCriteriaDataDTO.getNegativeTolerance()) ||
                                    !isNullorEmpty(qifCriteriaDataDTO.getPositiveTolerance()) ) {
                                if ( !isNullorEmpty(qifCriteriaDataDTO.getNegativeTolerance()) ) {
                                    qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getNegativeTolerance());
                                }
                                if ( !isNullorEmpty(qifCriteriaDataDTO.getPositiveTolerance()) ) {
                                    if ( isNullorEmpty(qifCriteriaDataDTO.getCritDesc()) ) {
                                        qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getPositiveTolerance());
                                    } else {
                                        qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getCritDesc().concat(" ").concat(qifCriteriaDataDTO.getPositiveTolerance()));
                                    }
                                }
                            } else if ( "M".equals(qifCriteriaDataDTO.getToleranceType()) ) {
                                if ( qifCriteriaDataDTO.getSpecMin() != null ) {
                                    qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getSpecMin().toString());
                                }
                                if ( qifCriteriaDataDTO.getSpecMax() != null ) {
                                    if ( isNullorEmpty(qifCriteriaDataDTO.getCritDesc()) ) {
                                        qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getSpecMax().toString());
                                    } else {
                                        qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getCritDesc().concat(" ").concat(qifCriteriaDataDTO.getSpecMax().toString()));
                                    }
                                }
                            } else if ( "N".equals(qifCriteriaDataDTO.getToleranceType()) && qifCriteriaDataDTO.getSpecMin() != null ) {
                                qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getSpecMin().toString());
                            } else if ( "X".equals(qifCriteriaDataDTO.getToleranceType()) && qifCriteriaDataDTO.getSpecMax() != null ) {
                                qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getSpecMax().toString());
                            }
                        }

                        if ( !isNullorEmpty(qifCriteriaDataDTO.getCritDesc()) && qifCriteriaDataDTO.getCritDesc().length() > 30 ) {
                            qifCriteriaDataDTO.setCritDesc(qifCriteriaDataDTO.getCritDesc().substring(0, 29));
                        }

                        qifCriteriaDataDTOList.add(qifCriteriaDataDTO);
                    }
                }
            }
        }        
        
        return qifCriteriaDataDTOList;
    }
    
    public QIFMeasurementResponseDTO getQIFMeasurementData(Document doc) {
        QIFMeasurementResponseDTO response = new QIFMeasurementResponseDTO();
        List<QIFMeasurementDataDTO> qifMeasurementDataDTOList = new ArrayList<>();
        
        String itemID = null;
        String criteriaName = null;
        HashMap<String, String> criteriaNames = new HashMap<>();
        HashMap<String, String> serialNumbers = new HashMap<>();
        HashMap<String, Long> passQuantities = new HashMap<>();
        HashMap<String, Long> failQuantities = new HashMap<>();
        
        NodeList characteristicsNodeList = doc.getElementsByTagName("Characteristics");
        for (int temp = 0; temp < characteristicsNodeList.getLength(); temp++) {
            Node characteristicsNode = characteristicsNodeList.item(temp);
            
            NodeList characteristicsChildNodeList = characteristicsNode.getChildNodes();
            for (int characteristicChild = 0; characteristicChild < characteristicsChildNodeList.getLength(); characteristicChild++) {
                Node characteristicsChildNode = characteristicsChildNodeList.item(characteristicChild);
                if ("CharacteristicItems".equals(characteristicsChildNode.getNodeName())) {
                    NodeList characteristicItemNodeList = characteristicsChildNode.getChildNodes();
                    for (int itemChild = 0; itemChild < characteristicItemNodeList.getLength(); itemChild++) {
                        Node itemChildNode = characteristicItemNodeList.item(itemChild);
                        if ("LinearCoordinateCharacteristicItem".equals(itemChildNode.getNodeName()) && itemChildNode.getNodeType() == Node.ELEMENT_NODE) {
                            Element itemChildNodeData = (Element) itemChildNode;
                            if (itemChildNodeData.hasAttribute("id")) {
                                itemID = itemChildNodeData.getAttribute("id");
                                if ( itemChildNodeData.getElementsByTagName("Name").getLength() > 0 &&
                                        itemChildNodeData.getElementsByTagName("Name").item(0).getTextContent() != null ) {
                                    criteriaName = itemChildNodeData.getElementsByTagName("Name").item(0).getTextContent();                                    
                                }
                            }
                            if ( !isNullorEmpty(itemID) && !isNullorEmpty(criteriaName)) {
                                criteriaNames.put(itemID, criteriaName);
                            }
                            itemID = null;
                            criteriaName = null;
                        }
                    }
                }
            }
        }
        
        if (criteriaNames.size() > 0) {
            QIFMeasurementDataDTO qifMeasurementDataDTO = null;
        
            NodeList measurementResultsParentNodeList = doc.getElementsByTagName("MeasurementsResults");
            Node measurementResultsSetNode = null;
            Node actualComponentSetsNode = null;
            String actualComponentID = null;
            String serialNumber = null;
            boolean measurementPass = false;
            boolean measurementFail = false;
               
            for (int temp = 0; temp < measurementResultsParentNodeList.getLength(); temp++) {
                Node measurementResultsParentNode = measurementResultsParentNodeList.item(temp);
            
                NodeList measurementResultsChildNodeList = measurementResultsParentNode.getChildNodes();
                for (int measurementResultsChild = 0; measurementResultsChild < measurementResultsChildNodeList.getLength(); measurementResultsChild++) {
                    Node measurementResultsChildNode = measurementResultsChildNodeList.item(measurementResultsChild);
                    if ("MeasurementResultsSet".equals(measurementResultsChildNode.getNodeName())) {
                        measurementResultsSetNode = measurementResultsChildNode;                
                    }
                    if ("ActualComponentSets".equals(measurementResultsChildNode.getNodeName())) {
                        actualComponentSetsNode = measurementResultsChildNode;
                    }
                }
            
            
                if ( measurementResultsSetNode != null && actualComponentSetsNode != null ) {
                    NodeList actualComponentSetNodeList = actualComponentSetsNode.getChildNodes();
                    for (int actualComponentSetChild = 0; actualComponentSetChild < actualComponentSetNodeList.getLength(); actualComponentSetChild++) {
                        Node actualComponentSetChildNode = actualComponentSetNodeList.item(actualComponentSetChild);
                        if ("ActualComponentSet".equals(actualComponentSetChildNode.getNodeName())) {
                            NodeList componentSetNodeList = actualComponentSetChildNode.getChildNodes();
                            for (int componentSetChild = 0; componentSetChild < componentSetNodeList.getLength(); componentSetChild++) {
                                Node componentSetChildNode = componentSetNodeList.item(componentSetChild);
                                if ("ActualComponent".equals(componentSetChildNode.getNodeName())) {
                                    Node actualComponentNode = actualComponentSetChildNode;
                                    if (actualComponentNode.getNodeType() == Node.ELEMENT_NODE) {
                                        Element actualComponentData = (Element) actualComponentNode;

                                        if (actualComponentData.hasAttribute("id")) {
                                            actualComponentID = actualComponentData.getAttribute("id");
                                            if ( actualComponentData.getElementsByTagName("SerialNumber").getLength() > 0 &&
                                                    actualComponentData.getElementsByTagName("SerialNumber").item(0).getTextContent() != null ) {
                                                serialNumber = actualComponentData.getElementsByTagName("SerialNumber").item(0).getTextContent();
                                            }
                                        }

                                        if ( !isNullorEmpty(actualComponentID) && !isNullorEmpty(serialNumber)) {
                                            serialNumbers.put(actualComponentID, serialNumber);
                                        }
                                        actualComponentID = null;
                                        serialNumber = null;
                                    }
                                }
                            }
                        }
                    }                
                }
                
                if ( measurementResultsSetNode != null ) {
                    Node measuredCharacteristicsNode = null;
                    NodeList measurementResultsSetNodeList = measurementResultsSetNode.getChildNodes();
                    for (int measurementResultsSetChild = 0; measurementResultsSetChild < measurementResultsSetNodeList.getLength(); measurementResultsSetChild++ ) {
                        Node measurementResultsSetChildNode = measurementResultsSetNodeList.item(measurementResultsSetChild);
                        if ("MeasurementResults".equals(measurementResultsSetChildNode.getNodeName())) {
                            NodeList measurementResultsNodeList = measurementResultsSetChildNode.getChildNodes();
                            for (int measurementResultsChild = 0; measurementResultsChild < measurementResultsNodeList.getLength(); measurementResultsChild++ ) {
                                Node measurementResultsChildNode =  measurementResultsNodeList.item(measurementResultsChild);
                                if ("MeasuredCharacteristics".equals(measurementResultsChildNode.getNodeName())) {
                                    measuredCharacteristicsNode = measurementResultsChildNode;                                
                                }
                                if ("ActualComponentIds".equals(measurementResultsChildNode.getNodeName())) {
                                    Node actualComponentIdsNode = measurementResultsChildNode;
                                    if (actualComponentIdsNode.getNodeType() == Node.ELEMENT_NODE) {
                                        Element actualComponentIdsData = (Element) actualComponentIdsNode;
                                        if ( actualComponentIdsData.getElementsByTagName("Id").getLength() > 0 &&
                                                actualComponentIdsData.getElementsByTagName("Id").item(0).getTextContent() != null && 
                                                serialNumbers.containsKey(actualComponentIdsData.getElementsByTagName("Id").item(0).getTextContent())) {
                                            serialNumber = serialNumbers.get(actualComponentIdsData.getElementsByTagName("Id").item(0).getTextContent());
                                        }
                                    }
                                }
                                if ("InspectionStatus".equals(measurementResultsChildNode.getNodeName())) {
                                    Node inspectionStatusNode = measurementResultsChildNode;
                                    if (inspectionStatusNode.getNodeType() == Node.ELEMENT_NODE) {
                                        Element inspectionStatusData = (Element) inspectionStatusNode;
                                        if ( inspectionStatusData.getElementsByTagName("InspectionStatusEnum").getLength() > 0 &&
                                                inspectionStatusData.getElementsByTagName("InspectionStatusEnum").item(0).getTextContent() != null ) {
                                            if ("PASS".equals(inspectionStatusData.getElementsByTagName("InspectionStatusEnum").item(0).getTextContent()) ) {
                                                measurementPass = true;                                                
                                            } else if ("FAIL".equals(inspectionStatusData.getElementsByTagName("InspectionStatusEnum").item(0).getTextContent()) ) {
                                                measurementFail = true;                                                
                                            }                                            
                                        }
                                    }
                                }
                            }

                            if ( measuredCharacteristicsNode != null ) {
                                NodeList measuredCharacteristicsNodeList = measuredCharacteristicsNode.getChildNodes();
                                for (int measuredCharacteristicChild = 0; measuredCharacteristicChild < measuredCharacteristicsNodeList.getLength(); measuredCharacteristicChild++) {
                                    Node measuredCharacteristicChildNode = measuredCharacteristicsNodeList.item(measuredCharacteristicChild);
                                    if ("CharacteristicActuals".equals(measuredCharacteristicChildNode.getNodeName())) {
                                        NodeList characteristicActualsNodeList = measuredCharacteristicChildNode.getChildNodes();
                                        for ( int characteristicActualChild = 0; characteristicActualChild < characteristicActualsNodeList.getLength(); characteristicActualChild++) {
                                            Node characteristicActualChildNode = characteristicActualsNodeList.item(characteristicActualChild);
                                            if ("LinearCoordinateCharacteristicActual".equals(characteristicActualChildNode.getNodeName())) {
                                                Node linearCoordinateCharacteristicActualNode = characteristicActualChildNode;
                                                if (linearCoordinateCharacteristicActualNode.getNodeType() == Node.ELEMENT_NODE) {
                                                    qifMeasurementDataDTO = new QIFMeasurementDataDTO();
                                                    Element linearCoordinateCharacteristicData = (Element) linearCoordinateCharacteristicActualNode;
                                                    if (linearCoordinateCharacteristicData.getElementsByTagName("CharacteristicItemId").getLength() > 0 &&
                                                            linearCoordinateCharacteristicData.getElementsByTagName("CharacteristicItemId").item(0).getTextContent() != null &&
                                                            criteriaNames.containsKey(linearCoordinateCharacteristicData.getElementsByTagName("CharacteristicItemId").item(0).getTextContent())) {
                                                        criteriaName = criteriaNames.get(linearCoordinateCharacteristicData.getElementsByTagName("CharacteristicItemId").item(0).getTextContent());
                                                    }
                                                    if (linearCoordinateCharacteristicData.getElementsByTagName("Value").getLength() > 0 &&
                                                            linearCoordinateCharacteristicData.getElementsByTagName("Value").item(0).getTextContent() != null) {
                                                        qifMeasurementDataDTO.setMeasure(linearCoordinateCharacteristicData.getElementsByTagName("Value").item(0).getTextContent());                                                     
                                                    }
                                                    if (linearCoordinateCharacteristicData.getElementsByTagName("Status").getLength() > 0) {
                                                        NodeList statusChildNodeList = linearCoordinateCharacteristicData.getChildNodes();
                                                        for ( int statusChild = 0; statusChild < statusChildNodeList.getLength(); statusChild++) {
                                                            Node statusChildNode = statusChildNodeList.item(statusChild);
                                                            if ("Status".equals(statusChildNode.getNodeName()) &&
                                                                    statusChildNode.getNodeType() == Node.ELEMENT_NODE) {
                                                                Element characteristicStatusData = (Element) statusChildNode;
                                                                if (characteristicStatusData.getElementsByTagName("CharacteristicStatusEnum").getLength() > 0 &&
                                                                        characteristicStatusData.getElementsByTagName("CharacteristicStatusEnum").item(0).getTextContent() != null) {
                                                                    qifMeasurementDataDTO.setAttribute(characteristicStatusData.getElementsByTagName("CharacteristicStatusEnum").item(0).getTextContent().toUpperCase());
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                            }
                                            if ( !isNullorEmpty(serialNumber) ) {
                                                qifMeasurementDataDTO.setSerialNumber(serialNumber.toUpperCase());
                                                if ("PASS".equals(qifMeasurementDataDTO.getAttribute())) {
                                                    qifMeasurementDataDTO.setPassQty(1L);
                                                }
                                                if ("FAIL".equals(qifMeasurementDataDTO.getAttribute())) {
                                                    qifMeasurementDataDTO.setFailQty(1L);
                                                }
                                            } else {
                                                if ( !isNullorEmpty(criteriaName) ) {
                                                    if (measurementPass) {
                                                        if (passQuantities.containsKey(criteriaName)) {
                                                            Long passQty = passQuantities.get(criteriaName) + 1L;
                                                            passQuantities.replace(criteriaName, passQty);
                                                        } else {
                                                            passQuantities.put(criteriaName, 1L);                                                            
                                                        }
                                                    } else if (measurementFail) {
                                                        if (failQuantities.containsKey(criteriaName)) {
                                                            Long failQty = failQuantities.get(criteriaName) + 1L;
                                                            failQuantities.replace(criteriaName, failQty);                                                            
                                                        } else {
                                                            failQuantities.put(criteriaName, 1L);                                                            
                                                        }                                                        
                                                    }
                                                }                      
                                            }
                                            if ( !isNullorEmpty(criteriaName) ) {
                                                qifMeasurementDataDTO.setCritCode(criteriaName.toUpperCase());
                                                qifMeasurementDataDTOList.add(qifMeasurementDataDTO);
                                            }
                                            criteriaName = null;
                                            qifMeasurementDataDTO = null;
                                        }                                        
                                    }
                                }                                
                            }
                            serialNumber = null;
                            measuredCharacteristicsNode = null;
                        }
                    }
                    measurementResultsSetNode = null;
                    actualComponentSetsNode = null;
                    measurementPass = false;
                    measurementFail = false;
                }
            }
        }
        
        response.setMeasurementDataList(qifMeasurementDataDTOList);
        response.setPassQuantities(passQuantities);
        response.setFailQuantities(failQuantities);
        
        return response;
    } 
    
    public QIFTraceabilityDataDTO getQIFTraceabilityInfo(Document doc){
        QIFTraceabilityDataDTO response =  new QIFTraceabilityDataDTO();
        String customerNumber = "";
        String supplierNumber = "";
        String poNumber = "";
        
        NodeList preInspectionNodeList = doc.getElementsByTagName("PreInspectionTraceability");  
        for (int temp = 0; temp < preInspectionNodeList.getLength(); temp++) {
            Node preInspectionNode = preInspectionNodeList.item(temp);
            
            if (preInspectionNode.getNodeType() == Node.ELEMENT_NODE) {
                Element preInspectionData = (Element) preInspectionNode;
                if (preInspectionData.getElementsByTagName("SupplierCode").getLength() > 0 &&
                        preInspectionData.getElementsByTagName("SupplierCode").item(0).getTextContent() != null) {
                    supplierNumber = preInspectionData.getElementsByTagName("SupplierCode").item(0).getTextContent(); 
                }
                if (preInspectionData.getElementsByTagName("PurchaseOrderNumber").getLength() > 0 &&
                        preInspectionData.getElementsByTagName("PurchaseOrderNumber").item(0).getTextContent() != null) {
                    poNumber = preInspectionData.getElementsByTagName("PurchaseOrderNumber").item(0).getTextContent();
                }
                NodeList preInspectionTraceNodeList = preInspectionNode.getChildNodes();
                for (int preInspectionTrace = 0; preInspectionTrace < preInspectionTraceNodeList.getLength(); preInspectionTrace++) {
                    Node preInspectionTraceNode = preInspectionTraceNodeList.item(preInspectionTrace);
                    if ("CustomerOrganization".equals(preInspectionTraceNode.getNodeName())) {
                        Node customerOrganizationNode = preInspectionTraceNode;
                        if (customerOrganizationNode.getNodeType() == Node.ELEMENT_NODE) {
                            Element customerOrganization = (Element) customerOrganizationNode;
                            if (customerOrganization.getElementsByTagName("CustomerNumber").getLength() > 0 &&
                                    customerOrganization.getElementsByTagName("CustomerNumber").item(0).getTextContent() != null ) {
                                customerNumber = customerOrganization.getElementsByTagName("CustomerNumber").item(0).getTextContent();
                            }
                        }
                    }
                }
            }
        }
        
        NodeList measurementResultsParentNodeList = doc.getElementsByTagName("MeasurementsResults");
        for (int temp = 0; temp < measurementResultsParentNodeList.getLength(); temp++) {
            Node measurementResultsParentNode = measurementResultsParentNodeList.item(temp);
            NodeList measurementResultsChildNodeList = measurementResultsParentNode.getChildNodes();
            for (int measurementResultsChild = 0; measurementResultsChild < measurementResultsChildNodeList.getLength(); measurementResultsChild++) {
                Node measurementResultsChildNode = measurementResultsChildNodeList.item(measurementResultsChild);
                if ("MeasurementResultsSet".equals(measurementResultsChildNode.getNodeName())) {
                    NodeList measurementResultsSetNodeList = measurementResultsChildNode.getChildNodes();
                    for (int measurementResultsSetChild = 0; measurementResultsSetChild < measurementResultsSetNodeList.getLength(); measurementResultsSetChild++ ) {
                        Node measurementResultsSetChildNode = measurementResultsSetNodeList.item(measurementResultsSetChild);
                        if ("MeasurementResults".equals(measurementResultsSetChildNode.getNodeName())) {
                            NodeList measurementResultsNodeList = measurementResultsSetChildNode.getChildNodes();
                            for (int measurementResultsSubChild = 0; measurementResultsSubChild < measurementResultsNodeList.getLength(); measurementResultsSubChild++ ) {
                                Node measurementResultsSubChildNode =  measurementResultsNodeList.item(measurementResultsSubChild);
                                if ("InspectionTraceability".equals(measurementResultsSubChildNode.getNodeName())) {
                                    Node inspectionNode = measurementResultsChildNode;
                                    if (inspectionNode.getNodeType() == Node.ELEMENT_NODE) {
                                        Element inspectionData = (Element) inspectionNode;
                                        if (inspectionData.getElementsByTagName("SupplierCode").getLength() > 0 &&
                                                inspectionData.getElementsByTagName("SupplierCode").item(0).getTextContent() != null) {
                                            supplierNumber = inspectionData.getElementsByTagName("SupplierCode").item(0).getTextContent(); 
                                        }
                                        if (inspectionData.getElementsByTagName("PurchaseOrderNumber").getLength() > 0 &&
                                                inspectionData.getElementsByTagName("PurchaseOrderNumber").item(0).getTextContent() != null) {
                                            poNumber = inspectionData.getElementsByTagName("PurchaseOrderNumber").item(0).getTextContent();
                                        }
                                        NodeList inspectionTraceNodeList = inspectionNode.getChildNodes();
                                        for (int inspectionTrace = 0; inspectionTrace < inspectionTraceNodeList.getLength(); inspectionTrace++) {
                                            Node inspectionTraceNode = inspectionTraceNodeList.item(inspectionTrace);
                                            if ("CustomerOrganization".equals(inspectionTraceNode.getNodeName())) {
                                                Node customerOrganizationNode = inspectionTraceNode;
                                                if (customerOrganizationNode.getNodeType() == Node.ELEMENT_NODE) {
                                                    Element customerOrganization = (Element) customerOrganizationNode;
                                                    if (customerOrganization.getElementsByTagName("CustomerNumber").getLength() > 0 &&
                                                            customerOrganization.getElementsByTagName("CustomerNumber").item(0).getTextContent() != null ) {
                                                        customerNumber = customerOrganization.getElementsByTagName("CustomerNumber").item(0).getTextContent();
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }      
        
        response.setCustomerNumber(customerNumber.toUpperCase());
        response.setSupplierNumber(supplierNumber.toUpperCase());
        response.setPoNumber(poNumber.toUpperCase());
        
        return response;
    }
}
