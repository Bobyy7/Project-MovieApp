import { ThemeToggler } from "@/components/ui/ThemeToggler";
import { Movies } from "@/data/MovieData";
import { type } from "os";

export default function Home() {
  //   type Student = {
  //     name: string;
  //     age: number;
  //     gender: string;
  //   };
  //   const me: Student = {
  //     name: "Tsogzolboo",
  //     age: 18,
  //     gender: "male",
  //   };

  //   function introduce(student: Student) {
  //     return ` My name is ${student.name} im ${student.age} `;
  //   }
  //   console.log(introduce(me));
  // }
  return (
    <div>
      <div>
        <div className="w-9.5 h-9.5 rounded-"></div>
      </div>
      <div>
        <ThemeToggler />
      </div>

      {Movies.map}
    </div>
  );
}
