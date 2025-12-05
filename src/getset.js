let employee = {
               "id":1234,
               "name":{
                       "fname":"jee",
                       "lname":"by"
                       },
                "dept":{
                       "skills":"java full stack",
                       "defult":"skills are there are job"
                },
                 get fullname(){
                      return `${this.name.fname} ${this.name.lname}`;

                               },
                            set fullname(employee){
//                               [this.name.fname,this.name.lname] = employee.split(' ')//array distraction we are converting string to array we are not storing array in any separate var here
                               //directly we are giving array to the fname and lname so its not printing in form of array(means brackets not vissible)
                                //but its internally array (brackets not showing )

                                 let arr = employee.split(' ');
                                console.log(arr); // 👈 Now you’ll see array here cause we take arr to store array and printing ar ["Naveen", "Patnaik"]
                                 [this.name.fname,this.name.lname]=arr;
                               },
               }

               console.log(employee.name.fname)
               console.log(employee.dept.skills)
               console.log(employee.fullname)
              employee.fullname = "Naveen patnaik"
               console.log(employee.fullname);