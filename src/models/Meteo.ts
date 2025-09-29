export interface RawMeteoData {
    Date: number;
    Time: number;
    Temp_C: number;
    'Hum_%': number; // Aspas por causa de '%'
    Press_Bar: number;
    TempCabine_C: number;
    Charge: number;
    SR_Wm2: number;
    WindPeak_ms: number;
    WindSpeed_Inst: number;
    WindSpeed_Avg: number;
    WindDir_Inst: number;
    WindDir_Avg: number;
  }
  
  export class Meteo {
    public dateTime: Date;
    public tempC: number;
    public humidity: number;
    public pressure: number;
    public windSpeedAvg: number;
  
    constructor(data: RawMeteoData) {
      this.dateTime = this.convertExcelDate(data.Date, data.Time);
      this.tempC = data.Temp_C;
      this.humidity = data['Hum_%'];
      this.pressure = data.Press_Bar;
      this.windSpeedAvg = data.WindSpeed_Avg;
    }
  
    /** * Converte o formato de data e hora do Excel para um objeto Date do JavaScript.
     * @param excelDate - O número de dias desde 1900 (padrão do Excel).
     * @param excelTime - A fração de um dia de 24 horas.
     * @returns - Um objeto Date. 
     */
    private convertExcelDate(excelDate: number, excelTime: number): Date {
      const jsDate = new Date(Date.UTC(1899, 11, 30 + excelDate + excelTime));
      return jsDate;
    }
  }  