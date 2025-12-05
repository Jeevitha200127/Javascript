class Car {
    String name;
    String color;
Car(String name){
this.name=name;
}
    Car(String name, String color) {
        this.name = name;
        this.color = color;
    }
}

class Ferrari extends Car {
    String model;

    Ferrari(String model, String name, String color) {
        super(name, color);   // this calls Car constructor

        this.model = model;
    }

    void demo() {
        System.out.println(model + " " + name + " " + color);
    }
}

public class Main {
    public static void main(String[] args) {
    Ferarri f1=new Ferarri("bw","red");
        Ferrari f = new Ferrari("GM21", "Rolls Royce pantam", "Black");
        f.demo(); // GM21 Rolls Royce pantam Black
    }
}
