

import XLSX from "xlsx"          
                                    // export -- this getReadData() function (transfered to Excel.spec.js) file
export async function getReadData()         // async function method
{

const workbook = XLSX.readFile("test-Data/Excel_Data.xlsx")   // method & path
 
const worksheet = workbook.Sheets["userdata"]  // property., it (mentioned sheet name) in excel bottom

const data = XLSX.utils.sheet_to_json(worksheet)      // liberary -- used to convert,revert data format like (xlsx to json)

return data

}