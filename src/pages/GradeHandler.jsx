import { useParams } from "react-router-dom";
import ClassStudents from "./ClassStudents";

export default function GradeHandler() {
  const { grade } = useParams();
    return <
      ClassStudents 
      grade={grade}
      // group="all" 
    />;
}
//   if (noGroupGrades.includes(grade)) {
//   //   return <
//   //     ClassStudents 
//   //     grade={grade}
//   //     // group="all" 
//   //   />;

//   // } else {
//   //   // For grades 9-10, show group selection
//   //   return <
//   //   ClassGroups
    
//   //   />;
//   // }
// }
