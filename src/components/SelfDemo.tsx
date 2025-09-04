// Self SDK Demo Component
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { useSelfClient } from '@selfxyz/mobile-sdk-alpha';
import type { MRZInfo, ScanResult } from '@selfxyz/mobile-sdk-alpha';

export const SelfDemo: React.FC = () => {
  const client = useSelfClient();
  const [mrzInfo, setMrzInfo] = useState<MRZInfo | null>(null);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState(false);

  const handleMRZScan = async () => {
    try {
      setIsScanning(true);
      const result = await client.scanDocument({
        mode: 'mrz',
      });
      setScanResult(result);
      if (result.mode === 'mrz' && result.mrzInfo) {
        setMrzInfo(result.mrzInfo);
        Alert.alert('Success', 'MRZ scanned successfully!');
      }
    } catch (error: any) {
      Alert.alert('Error', `MRZ scan failed: ${error?.message || 'Unknown error'}`);
    } finally {
      setIsScanning(false);
    }
  };

  const handleNFCScan = async () => {
    if (!mrzInfo) {
      Alert.alert('Error', 'Please scan MRZ first to get passport details');
      return;
    }

    try {
      setIsScanning(true);
      const result = await client.scanDocument({
        mode: 'nfc',
        passportNumber: mrzInfo.documentNumber,
        dateOfBirth: mrzInfo.dateOfBirth,
        dateOfExpiry: mrzInfo.dateOfExpiry,
      });
      setScanResult(result);
      Alert.alert('Success', 'NFC scan completed successfully!');
    } catch (error: any) {
      Alert.alert('Error', `NFC scan failed: ${error?.message || 'Unknown error'}`);
    } finally {
      setIsScanning(false);
    }
  };

  const handleValidateDocument = async () => {
    if (!scanResult || scanResult.mode !== 'nfc') {
      Alert.alert('Error', 'Please scan a document first');
      return;
    }

    try {
      const validationResult = await client.validateDocument({
        scan: scanResult,
      });
      Alert.alert('Validation Result', JSON.stringify(validationResult, null, 2));
    } catch (error: any) {
      Alert.alert('Error', `Validation failed: ${error?.message || 'Unknown error'}`);
    }
  };

  const handleGenerateProof = async () => {
    if (!scanResult || scanResult.mode !== 'nfc') {
      Alert.alert('Error', 'Please scan and validate a document first');
      return;
    }

    try {
      const proofRequest = {
        type: 'disclose' as const,
        payload: {
          minAge: 18,
          type: 'age_verification',
        },
      };

      const proof = await client.generateProof(proofRequest);
      Alert.alert('Success', 'Proof generated successfully!');
      console.log('Generated proof:', proof);
    } catch (error: any) {
      Alert.alert('Error', `Proof generation failed: ${error?.message || 'Unknown error'}`);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Self SDK Demo</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Document Scanning</Text>

        <TouchableOpacity
          style={[styles.button, isScanning && styles.buttonDisabled]}
          onPress={handleMRZScan}
          disabled={isScanning}
        >
          <Text style={styles.buttonText}>
            {isScanning ? 'Scanning...' : 'Scan MRZ'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            (!mrzInfo || isScanning) && styles.buttonDisabled,
          ]}
          onPress={handleNFCScan}
          disabled={!mrzInfo || isScanning}
        >
          <Text style={styles.buttonText}>
            {isScanning ? 'Scanning...' : 'Scan NFC'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Document Processing</Text>

        <TouchableOpacity
          style={[
            styles.button,
            (!scanResult || scanResult.mode !== 'nfc') && styles.buttonDisabled,
          ]}
          onPress={handleValidateDocument}
          disabled={!scanResult || scanResult.mode !== 'nfc'}
        >
          <Text style={styles.buttonText}>Validate Document</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            (!scanResult || scanResult.mode !== 'nfc') && styles.buttonDisabled,
          ]}
          onPress={handleGenerateProof}
          disabled={!scanResult || scanResult.mode !== 'nfc'}
        >
          <Text style={styles.buttonText}>Generate Proof</Text>
        </TouchableOpacity>
      </View>

      {mrzInfo && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>MRZ Information</Text>
          <Text style={styles.infoText}>
            Document Number: {mrzInfo.documentNumber}
          </Text>
          <Text style={styles.infoText}>
            Date of Birth: {mrzInfo.dateOfBirth}
          </Text>
          <Text style={styles.infoText}>
            Date of Expiry: {mrzInfo.dateOfExpiry}
          </Text>
          <Text style={styles.infoText}>
            Issuing Country: {mrzInfo.issuingCountry}
          </Text>
          <Text style={styles.infoText}>
            Document Type: {mrzInfo.documentType}
          </Text>
        </View>
      )}

      {scanResult && scanResult.mode === 'nfc' && scanResult.passportData && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>NFC Data Available</Text>
          <Text style={styles.infoText}>
            Document Type: {scanResult.passportData.documentType}
          </Text>
          <Text style={styles.infoText}>
            Data Groups: {scanResult.passportData.dgPresents?.join(', ')}
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  section: {
    marginBottom: 30,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 8,
    color: '#666',
  },
});
