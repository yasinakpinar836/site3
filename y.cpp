#include <iostream>
#include <fstream>
#include <string>
#include <cstdio>

using namespace std;

void dosyaAc(string dosyaAdi) 

{
    ofstream dosya(dosyaAdi, ios::app);
    if (dosya.is_open()) 
    {
        cout << "Dosya basariyla acildi: " << dosyaAdi << endl;
        dosya.close();
    } 
    else {
        cout << "Dosya acilamadi!" << endl;  }
}

void dosyayaYaz(string dosyaAdi)

 {
    ofstream dosya(dosyaAdi, ios::app);
    if (dosya.is_open()) {
        string metin;
        cout << "Dosyaya yazilacak metni girin: ";
        cin.ignore();
        getline(cin, metin);
        dosya << metin << endl;
        cout << "Metin dosyaya yazildi." << endl;
        dosya.close();
    } 
    else {
        cout << "Dosya acilamadi!" << endl;  }
}

void dosyadanOku(string dosyaAdi)

 {
    ifstream dosya(dosyaAdi);
    if (dosya.is_open()) {
        string satir;
        cout << "Dosya icerigi:" << endl;
        while (getline(dosya, satir)) {
            cout << satir << endl;
        }
        dosya.close();
    } 
    else {
        cout << "Dosya acilamadi!" << endl;
    }
}

void dosyaSil(string dosyaAdi)
 {
    if (remove(dosyaAdi.c_str()) == 0)
     {
        cout << "Dosya basariyla silindi: " << dosyaAdi << endl;
    } else {
        cout << "Dosya silinemedi!" << endl;
    }
}

int main()
 {
    int secim;
    string dosyaAdi = "dosya.txt";

    do {
        cout << "\nMenu:\n";
        cout << "1. Dosya acma\n";
        cout << "2. Dosyaya yazma\n";
        cout << "3. Dosyadan okuma\n";
        cout << "4. Dosyayi silme\n";
        cout << "5. Cikis\n";
        cout << "Seciminiz: ";
        cin >> secim;

        switch (secim)  
         {
            case 1:
                dosyaAc(dosyaAdi);
                break;
            case 2:
                dosyayaYaz(dosyaAdi);
                break;
            case 3:
                dosyadanOku(dosyaAdi);
                break;
            case 4:
                dosyaSil(dosyaAdi);
                break;
            case 5:
                cout << "Programdan cikiliyor..." << endl;
                break;
            default:
                cout << "Gecersiz secim!" << endl;
        }
  } while (secim != 5);

    return 0;
}
