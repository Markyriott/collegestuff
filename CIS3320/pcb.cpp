#include <iostream>
#include <iomanip>
#include <fstream>
#include <string>
#include <map>
#include <vector>
using namespace std;

enum Algorithm{ FCFS, RR, SRTF };

// PCB object
struct PCB {
    int pid;
    string status;
    int priority;
    int burstTime;
    int arrivalTime;
};

// Queue to process PCBs
class PCBQueue{
private:

    static constexpr int MAX_QUEUE_SIZE = 100; // Max number of PCBs the queue can hold
    PCB pcb_items[MAX_QUEUE_SIZE];
    int head;
    int length;
    Algorithm algorithm;
    PCB fpcb_items[MAX_QUEUE_SIZE];
    int fhead;
    int flength;
    int time;
    struct pTiming {
            int arrivalTime;
            int iBurstTime;
            int rBurstTime;
            int completionTime;
            int turnaroundTime;
            int waitingTime;
            int responseTime;
    };

public:

    PCBQueue(Algorithm a) : algorithm(a), head(0), length(0), time(0), fhead(0), flength(0) {}
    bool isEmpty() const { return (length == 0 && flength == 0); }
    bool isFull() const { return length == MAX_QUEUE_SIZE; }  
    map<int, pTiming> pTimes;

        // Function to add a pcb to the queue. 
    bool put(const PCB& p) {
        if (isFull()) return false;
        
        if (pTimes.count(p.pid) == 0){ pTimes[p.pid] = pTiming{p.arrivalTime,p.burstTime, p.burstTime, 0, 0,0, -1}; }
        
        if (time < p.arrivalTime) {
            int ftail = (fhead + flength) % MAX_QUEUE_SIZE;
            fpcb_items[ftail] = p;
            flength++;
            return true;
        }

        pTimes[p.pid].rBurstTime = p.burstTime;
    
        if (algorithm == SRTF) {
            insert_front(p); 
            return true;
        }

        int tail = (head + length) % MAX_QUEUE_SIZE; 
        pcb_items[tail] = p;
        length++;
        return true;
    }

    // Function to retrieve pcb from the queue.
    bool get(PCB& p) {
        if (isEmpty()) return false;
        if (length == 0 && flength > 0) { addTime(fpcb_items[fhead].arrivalTime - time);}

        p = pcb_items[head];
        
        pTiming& pt = pTimes[p.pid];
        if (pt.responseTime == -1){
            pt.responseTime = time - p.arrivalTime;
        }

        head = (head + 1) % MAX_QUEUE_SIZE;
        length--;
        return true;
    }

    void insert_front(PCB p) {
        int pos = length;
        while ( pos > 0 && pcb_items[(head + pos - 1) % MAX_QUEUE_SIZE].burstTime > p.burstTime ){
            pcb_items[(head + pos) % MAX_QUEUE_SIZE] = pcb_items[(head + pos - 1) % MAX_QUEUE_SIZE];
            --pos;
        }

        pcb_items[(head + pos) % MAX_QUEUE_SIZE] = p;
        ++length;
    }

    void terminate(PCB& p) {
        pTimes[p.pid].completionTime = time;
        pTimes[p.pid].turnaroundTime = time - p.arrivalTime;
        pTimes[p.pid].waitingTime = pTimes[p.pid].turnaroundTime - pTimes[p.pid].iBurstTime; 
    }
    
    bool preemptCheck(const int tr){
        return length != 0 && tr > pcb_items[head].burstTime;
    }

    void addTime(int t) { 
        time += t;
        while (flength > 0 && fpcb_items[fhead].arrivalTime <= time){
            PCB p = fpcb_items[fhead];
            fhead = (fhead + 1) % MAX_QUEUE_SIZE;
            --flength;
            put(p);
        }
    }

    // Prints contents of the queue.
    void print() const {
        cout << "List of " << length << " CPU Jobs in PCB queue: \n";
        cout << left << "PID\tStatus\tPriority\n";
        for(int i = 0; i < length; i++){
            const PCB& p = pcb_items[(head + i) % MAX_QUEUE_SIZE];
            cout << left << p.pid << "\t" << p.status << "\t" << p.priority << endl; 
        }
        cout << "\n";
    }

    void printTimes() const {
        int turnaroundSum = 0;
        int waitingSum = 0;
        int responseSum = 0;
        int processCount = pTimes.size(); 
        cout << "PID" << setw(15) << "Burst" << setw(15) << "Arrival" << setw(15) << "Completion" << setw(15) << "Turnaround" << setw(15) << "Waiting" << setw(15) << "Response" << endl;
        for (const auto& [pid, timings] : pTimes) {
            turnaroundSum += timings.turnaroundTime;
            waitingSum += timings.waitingTime;
            responseSum += timings.responseTime;
            cout << pid << setw(15) << timings.iBurstTime << setw(15) << timings.arrivalTime << setw(15) <<  timings.completionTime << setw(15) << timings.turnaroundTime << setw(15) << timings.waitingTime << setw(15) << timings.responseTime << endl;
        } 
        cout << "Average Turnaround Time: " << turnaroundSum / processCount << "\nAverage Waiting Time: " << waitingSum / processCount << "\nAverage Repsonse Time: " << responseSum / processCount << endl;
    }
};

void fcfs(PCBQueue& queue){
    while(!queue.isEmpty()){
        PCB p;
        queue.get(p);
        queue.addTime(p.burstTime);
        queue.terminate(p);
    }
    queue.printTimes();
}

void rr(PCBQueue& queue){
    int timeSlice = 2;

    while(!queue.isEmpty()){
        PCB p;
        queue.get(p);

        if (p.burstTime > timeSlice) {
            queue.addTime(timeSlice);
            queue.put(PCB{p.pid, p.status, p.priority, p.burstTime - timeSlice, p.arrivalTime});
        } else {
            queue.addTime(p.burstTime);
            queue.terminate(p);
        }
    }
    queue.printTimes();
}

void srtf(PCBQueue& queue){
    while (!queue.isEmpty()){
        PCB p;
        queue.get(p);
        int i = 0;
        for(; i < p.burstTime; i++){
            if (queue.preemptCheck(p.burstTime - i)){
                queue.put(PCB{p.pid, p.status, p.priority, p.burstTime - i, p.arrivalTime});
                break;
            }
            queue.addTime(1);
        }
        if (i == p.burstTime) { queue.terminate(p); }
    }
    queue.printTimes();
}

int main() {
    int a;
    cout << "Select the algorithm: \n" << "1. First Come First Serve\n2. Round Robin\n3. Shortest Remaining Time First" << endl;
    cin >> a;

    PCBQueue queue(static_cast<Algorithm>(a - 1)); // Creates queue object
    
    ifstream file("data.txt"); //Opens data file
    if (!file){
        cerr << "Error opening data.txt\n";
        return 1;
    }
    
    // adds every pcb to the queue until the queue is full.
    PCB ip;
    while (file >> ip.pid >> ip.status >> ip.priority >> ip.burstTime >> ip.arrivalTime){ 
        if (queue.put(ip)) {
            cout << "Added PID " << ip.pid << " to queue.\n";
        } else {
            cout << "Unable to add PID " << ip.pid << ", queue is full.\n";
        }
    }
    file.close();
    cout << "\n";

    switch(a){
        case 2: 
        rr(queue);
        break;
        case 3: 
        srtf(queue);
        break;
        default:
        fcfs(queue);
    }
    return 0;
}

